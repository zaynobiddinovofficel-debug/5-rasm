export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Manrope"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        charcoal: '#0f1115',
        midnight: '#12141b',
        gold: '#f6c452',
        amber: '#f8b83a',
        cream: '#f9f4ea',
        mist: '#f3f3f6',
        leaf: '#4caf50',
        softgray: '#d9d9e2',
        stone: '#22252d',
        accent: '#ff8b4d',
      },
      boxShadow: {
        soft: '0 20px 50px rgba(0,0,0,0.25)',
        card: '0 15px 35px rgba(0,0,0,0.18)',
        glow: '0 0 0 12px rgba(246,196,82,0.12)',
      },
      backgroundImage: {
        'noise-dark': "radial-gradient(circle at 10% 20%, rgba(255,255,255,0.04) 0, transparent 35%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.03) 0, transparent 30%), linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 60%), linear-gradient(180deg, rgba(17,17,17,0.9) 0%, rgba(5,5,8,0.95) 100%)",
        'stone-light': 'linear-gradient(180deg,#f9f4ea 0%,#f1ede2 40%,#efe9dc 100%)',
      },
    },
  },
  plugins: [],
};
