
// tailwind.config.js (not used with CDN, provided for reference)
module.exports = {
  content: ['./index.html', './src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        accent: '#FFD600'
      },
      borderRadius: {
        'xl': '12px'
      }
    }
  },
  safelist: [
    "bg-[length:980px_auto]",
    "bg-[right_-180px_bottom_-80px]",
    "max-2xl:bg-[length:920px_auto]",
    "max-2xl:bg-[right_-160px_bottom_-70px]",
    "max-xl:bg-[length:860px_auto]",
    "max-xl:bg-[right_-130px_bottom_-60px]",
    "max-lg:bg-[length:720px_auto]",
    "max-lg:bg-[right_-90px_bottom_-44px]",
    "max-md:bg-[length:600px_auto]",
    "max-md:bg-[right_-70px_bottom_-32px]",
  ],
  plugins: []
};
