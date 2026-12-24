const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const tailwindcss = require("@tailwindcss/postcss");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");

const fs = require("fs");
const ts = require("typescript");

// Load the resume modules (plain TS) so each page can be prerendered.
// Without this, crawlers and tools that don't run JavaScript only see an empty #app.
function loadTs(file) {
	const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
		compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 },
	});
	const mod = { exports: {} };
	const requireTs = (name) => loadTs(path.resolve(path.dirname(file), `${name}.ts`));
	new Function("module", "exports", "require", outputText)(mod, mod.exports, requireTs);
	return mod.exports;
}

function prerender(html) {
	return html
		.replace('<span data-bind="text: year"></span>', `<span data-bind="text: year">${new Date().getFullYear()}</span>`);
}

// Copy src/img to the site: the social preview at the root (og:image), the rest in /img.
class ImagesPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const dir = path.resolve(__dirname, "src/img");
		compiler.hooks.thisCompilation.tap("ImagesPlugin", (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: "ImagesPlugin", stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL },
				() => {
					for (const name of fs.readdirSync(dir)) {
						const target = name === "preview.jpeg" ? name : `img/${name}`;
						compilation.emitAsset(target, new sources.RawSource(fs.readFileSync(path.join(dir, name))));
					}
				}
			);
		});
	}
}

module.exports = (env, argv) => {
	const isProduction = argv.mode === "production";

	// Base paths for static files and output
	const paths = {
		src: path.resolve(__dirname, "src"), // Source folder
		public: path.resolve(__dirname, "public"), // Static files folder
		output: path.resolve(__dirname, "dist"), // Build output folder
	};

	const { fr, en, META } = loadTs(path.join(paths.src, "components/content.ts"));
	const { renderScreen } = loadTs(path.join(paths.src, "components/screen.ts"));
	const htmlMinify = isProduction
		? {
			collapseWhitespace: true,
			removeComments: true,
			removeRedundantAttributes: true,
			useShortDoctype: true,
			removeEmptyAttributes: true,
			removeStyleLinkTypeAttributes: true,
			keepClosingSlash: true,
			minifyJS: true,
			minifyCSS: true,
		}
		: false;
	const page = (filename, lang, body) =>
		new HtmlWebpackPlugin({
			template: path.join(paths.src, "index.html"),
			filename,
			lang,
			seo: META[lang],
			url: `https://claserre9.github.io/${lang === "en" ? "en/" : ""}`,
			appHtml: prerender(body),
			minify: htmlMinify,
		});

	return {
		// Entry point for your application
		entry: {
			app: path.join(paths.src, "index.ts"),
		},

		// Mode: production or development
		mode: isProduction ? "production" : "development",

		// Source maps: easier debugging in development
		devtool: isProduction ? false : "source-map",

		// File caching for faster rebuilds
		cache: {
			type: "filesystem",
		},

		// Module rules: Loaders for different file types
		module: {
			rules: [
				// TypeScript loader
				{
					test: /\.tsx?$/,
					use: {
						loader: "ts-loader",
						options: {
							configFile: isProduction
								? "tsconfig.prod.json"
								: "tsconfig.dev.json",
						},
					},
					exclude: /node_modules/,
				},
				// SCSS and CSS loader
				{
					test: /\.css$/,
					use: [
						isProduction ? MiniCssExtractPlugin.loader : "style-loader",
						{
							loader: "css-loader",
							options: {
								sourceMap: !isProduction,
							},
						},
						{
							loader: "postcss-loader",
							options: {
								sourceMap: !isProduction,
								postcssOptions: {
									plugins: [tailwindcss()],
								},
							},
						},
					],
				},
			],
		},

		// Resolve file extensions
		resolve: {
			extensions: [".ts", ".js"],
		},

		// Output configuration
		output: {
			filename: isProduction ? "[name].[contenthash].js" : "[name].js",
			path: paths.output,
			publicPath: "/", // Serve files from the root for production
			clean: true,
		},

		// Optimization: Minification and chunk splitting
		optimization: {
			minimize: isProduction,
			minimizer: [
				// calc: false — cssnano ne comprend pas certains calc() de daisyUI.
				new CssMinimizerPlugin({ minimizerOptions: { preset: ["default", { calc: false }] } }),
				new TerserPlugin({
					terserOptions: {
						compress: {
							drop_console: true,
							drop_debugger: true,
							passes: 2,
							pure_funcs: ["console.info", "console.debug"],
						},
						mangle: true,
						output: {
							comments: false,
						},
					},
					extractComments: false,
					parallel: true,
				}),
			],
			splitChunks: {
				cacheGroups: {
					vendor: {
						test: /[\\/]node_modules[\\/]/,
						name: "vendors",
						chunks: "all",
					},
				},
			},
			runtimeChunk: "single",
		},

		// Plugins
		plugins: [
			// One fully rendered HTML file per language: / (French) and /en/ (English).
			page("index.html", "fr", renderScreen(fr)),
			page("en/index.html", "en", renderScreen(en)),
			new ImagesPlugin(),
			new MiniCssExtractPlugin({
				filename: isProduction
					? "[name].[contenthash].css"
					: "[name].css",
			}),
		],

		// Dev Server for development workflow
		devServer: {
			static: {
				directory: paths.public,
			},
			port: 8080,
			compress: true,
			open: true,
			historyApiFallback: true,
		},

		// Suppress excessive build output
		stats: {
			warnings: false,
		},

		// Performance improvements: Warn on large files in production
		performance: {
			hints: isProduction ? "warning" : false,
		},
	};
};
