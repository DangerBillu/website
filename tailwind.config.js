/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {},
  },
  plugins: [],
}

module.exports = {
  theme: {
      extend: {
          colors: {
              customGray: '#babfc4',
              customPrimary: '#004ca8', 
              customSecondary: '#3e78b1',
              customAccent: '#443dff',
              customBg: '#f8f8f8',
          },
      },
  },
  variants: {},
  plugins: [],
}

module.exports = {
  theme: {
    extend: {
      writingMode: {
        'vertical-rl': 'vertical-rl',
        'vertical-lr': 'vertical-lr',
      },
    },
  },
  variants: {},
  plugins: [],
}

export default {
  theme: {
     extend: {}, 
 },
plugins: [require('tailwindcss-motion')], 
};