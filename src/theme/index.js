import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    brand: {
      50: "#F9F9F9", // Off White
      100: "#F5F5F5",
      200: "#E4DCCF", // Warm Beige
      300: "#D4C4B0",
      400: "#C4B49A",
      500: "#1A1A1A", // Charcoal
      600: "#151515",
      700: "#101010",
      800: "#0A0A0A",
      900: "#050505",
    },
    warm: {
      50: "#F9F9F9", // Off White
      100: "#F5F5F5",
      200: "#E4DCCF", // Warm Beige
      300: "#D4C4B0",
      400: "#C4B49A",
      500: "#B4A485",
      600: "#A49470",
      700: "#94845B",
      800: "#847446",
      900: "#746431",
    },
    charcoal: {
      50: "#F5F5F5",
      100: "#E5E5E5",
      200: "#CCCCCC",
      300: "#B3B3B3",
      400: "#999999",
      500: "#1A1A1A", // Charcoal
      600: "#151515",
      700: "#101010",
      800: "#0A0A0A",
      900: "#050505",
    },
    gray: {
      50: "#F9F9F9", // Off White
      100: "#F5F5F5",
      200: "#E4DCCF", // Warm Beige
      300: "#D4C4B0",
      400: "#C4B49A",
      500: "#B4A485",
      600: "#A49470",
      700: "#94845B",
      800: "#847446",
      900: "#746431",
    },
  },
  fonts: {
    heading:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  styles: {
    global: {
      body: {
        bg: "warm.50", // Off White background
        color: "charcoal.500", // Charcoal text
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: "500",
        borderRadius: "lg",
        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
      },
      variants: {
        solid: {
          bg: "charcoal.500",
          color: "warm.50",
          _hover: {
            bg: "charcoal.600",
            transform: "translateY(-2px)",
            boxShadow: "xl",
          },
          _active: {
            transform: "translateY(0px)",
          },
        },
        outline: {
          borderColor: "warm.200",
          color: "charcoal.500",
          _hover: {
            bg: "warm.100",
            borderColor: "charcoal.500",
            transform: "translateY(-1px)",
            boxShadow: "lg",
          },
        },
      },
    },
    Input: {
      variants: {
        filled: {
          field: {
            bg: "warm.50",
            border: "1px solid",
            borderColor: "warm.200",
            color: "charcoal.500",
            _hover: {
              borderColor: "warm.300",
            },
            _focus: {
              borderColor: "charcoal.500",
              boxShadow: "0 0 0 1px var(--chakra-colors-charcoal-500)",
            },
          },
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: "xl",
          boxShadow: "sm",
          border: "1px solid",
          borderColor: "warm.200",
          bg: "warm.50",
          transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
          _hover: {
            boxShadow: "lg",
            transform: "translateY(-2px)",
          },
        },
      },
    },
  },
  config: {
    initialColorMode: "light",
    useSystemColorMode: false,
  },
});

export default theme;
