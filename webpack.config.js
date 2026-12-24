const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const tailwindcss = require("@tailwindcss/postcss");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");

const fs = require("fs");
const ts = require("typescript");

// Load the resume templates (plain TS functions) so each page can be prerendered.
// Without this, crawlers and tools that don't run JavaScript only see an empty #app.
function loadResumes() {
	const file = path.resolve(__dirname, "src/components/resumes.ts");
	const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
		compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 },
	});
	const mod = { exports: {} };
	new Function("module", "exports", outputText)(mod, mod.exports);
	return mod.exports;
}

function prerender(html) {
	return html
		.replace('<span data-bind="text: year"></span>', `<span data-bind="text: year">${new Date().getFullYear()}</span>`);
}

// Copy the social preview image to the site root, where the og:image tag points.
class PreviewImagePlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const file = path.resolve(__dirname, "src/img/preview.jpeg");
		compiler.hooks.thisCompilation.tap("PreviewImagePlugin", (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: "PreviewImagePlugin", stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL },
				() => compilation.emitAsset("preview.jpeg", new sources.RawSource(fs.readFileSync(file)))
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

	const resumes = loadResumes();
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
			seo: resumes.META[lang],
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
			page("index.html", "fr", resumes.getFrenchResume()),
			page("en/index.html", "en", resumes.getEnglishResume()),
			new PreviewImagePlugin(),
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
