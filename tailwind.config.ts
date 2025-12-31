import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    '*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        oranienbaum: ['var(--font-oranienbaum)', 'serif'],
        'instrument-sans': ['var(--font-instrument-sans)', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
        'base-background': '#FFFFFF',
        'base-background-dark': '#001C1B',
        disabled: {
          DEFAULT: '#E0E4E3',
          text: '#E0E4E3',
          dark: '#C6CCCB',
        },
        error: {
          DEFAULT: '#FF554B ',
          dark: '#4D100D',
          muted: '#B3261E ',
          light: '#FF554B ',
        },
        warning: {
          DEFAULT: '#E39125',
          dark: '#80430D',
          muted: '#E67817',
          light: '#E39125 ',
        },
        success: {
          DEFAULT: '#00ED6B ',
          dark: '#2E7D32',
          muted: '#54E35B',
          light: '#00ED6B',
        },
        pine: {
          DEFAULT: '#004C42',
          50: '#ecfffb',
          100: '#bdfff6',
          200: '#7bffee',
          300: '#31ffe6',
          400: '#00ffd7',
          500: '#00edc0',
          600: '#00bfa0',
          700: '#009780',
          800: '#007767',
          900: '#004C42',
          950: '#002D2B',
        },
        darkpine: {
          DEFAULT: '#003330',
          100: '#c8fff2',
          200: '#90ffe5',
          300: '#51f7d7',
          400: '#1de4c4',
          500: '#05c7ab',
          600: '#05c7ab',
          700: '#058072',
          800: '#0a655c',
          850: '#00423B',
          900: '#0E534D',
          950: '#001C1B',
        },

        mint: {
          DEFAULT: '#74FF8D',
          50: '#EEFFF0',
          700: '#B6FFC3',
        },
        zinc: {
          700: '#002C28',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      backgroundImage: {
        'sidebar-left': "url('/images/sidebar/sidebar-left.png')",
        'sidebar-right': "url('/images/sidebar/sidebar-right.png')",
      },
    },
  },
  plugins: [],
};
export default config;
