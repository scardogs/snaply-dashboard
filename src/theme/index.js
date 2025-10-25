import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    brand: {
      50: "#f0f9ff",
      100: "#e0f2fe",
      200: "#bae6fd",
      300: "#7dd3fc",
      400: "#38bdf8",
      500: "#0ea5e9",
      600: "#0284c7",
      700: "#0369a1",
      800: "#075985",
      900: "#0c4a6e",
    },
    gray: {
      50: "#f8fafc",
      100: "#f1f5f9",
      200: "#e2e8f0",
      300: "#cbd5e1",
      400: "#94a3b8",
      500: "#64748b",
      600: "#475569",
      700: "#334155",
      800: "#1e293b",
      900: "#0f172a",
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
        bg: "gray.50",
        color: "gray.800",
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
          _hover: {
            transform: "translateY(-2px)",
            boxShadow: "xl",
          },
          _active: {
            transform: "translateY(0px)",
          },
        },
        outline: {
          _hover: {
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
            bg: "white",
            border: "1px solid",
            borderColor: "gray.200",
            _hover: {
              borderColor: "brand.300",
            },
            _focus: {
              borderColor: "brand.500",
              boxShadow: "0 0 0 1px var(--chakra-colors-brand-500)",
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
          borderColor: "gray.100",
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
