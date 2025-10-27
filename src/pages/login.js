import { useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Container,
  VStack,
  Input,
  Button,
  Text,
  Heading,
  Alert,
  AlertIcon,
  Link,
  useToast,
  Image,
  HStack,
  Icon,
  InputGroup,
  InputLeftElement,
  Divider,
  useColorModeValue,
  Fade,
  ScaleFade,
  SlideFade,
} from "@chakra-ui/react";
import { useAuth } from "../contexts/AuthContext";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const router = useRouter();
  const toast = useToast();

  const bgGradient = useColorModeValue(
    "linear(to-br, warm.50, warm.100, warm.200)",
    "linear(to-br, charcoal.900, charcoal.800)"
  );

  const cardBg = useColorModeValue("warm.50", "charcoal.800");
  const borderColor = useColorModeValue("warm.200", "charcoal.600");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await login(email, password);

    if (result.success) {
      toast({
        title: "Welcome back! 🎉",
        description: "You've successfully signed in",
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      });
      router.push("/dashboard");
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <Box
      minH="100vh"
      bgGradient={bgGradient}
      position="relative"
      overflow="hidden"
    >
      {/* Background Pattern */}
      <Box
        position="absolute"
        top="-50%"
        right="-50%"
        width="200%"
        height="200%"
        opacity={0.1}
        bgGradient="radial(circle, warm.300 1px, transparent 1px)"
        bgSize="50px 50px"
        animation="float 20s ease-in-out infinite"
      />

      <Container maxW="md" py={12} position="relative" zIndex={1}>
        <Fade in={true} delay={0.2}>
          <VStack spacing={8} align="stretch">
            {/* Logo and Header */}
            <ScaleFade in={true} delay={0.4}>
              <VStack spacing={4} textAlign="center">
                <Box
                  p={4}
                  borderRadius="full"
                  bg="warm.50"
                  boxShadow="xl"
                  border="4px solid"
                  borderColor="warm.200"
                >
                  <Icon as={FiMail} boxSize={8} color="charcoal.500" />
                </Box>
                <VStack spacing={2}>
                  <Heading
                    size="xl"
                    color="charcoal.500"
                    fontWeight="700"
                    letterSpacing="-0.02em"
                  >
                    Welcome back
                  </Heading>
                  <Text color="warm.600" fontSize="lg">
                    Sign in to continue your journey
                  </Text>
                </VStack>
              </VStack>
            </ScaleFade>

            {/* Login Form */}
            <SlideFade in={true} delay={0.6}>
              <Box
                bg={cardBg}
                p={8}
                borderRadius="2xl"
                boxShadow="xl"
                border="1px solid"
                borderColor={borderColor}
                backdropFilter="blur(10px)"
                bgGradient="linear(to-br, warm.50, warm.100)"
                position="relative"
                _before={{
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  bgGradient: "linear(to-r, warm.300, charcoal.500)",
                  borderRadius: "2xl 2xl 0 0",
                }}
              >
                <form onSubmit={handleSubmit}>
                  <VStack spacing={6}>
                    {error && (
                      <ScaleFade in={!!error}>
                        <Alert
                          status="error"
                          borderRadius="lg"
                          bg="red.50"
                          border="1px solid"
                          borderColor="red.200"
                        >
                          <AlertIcon color="red.500" />
                          {error}
                        </Alert>
                      </ScaleFade>
                    )}

                    <VStack spacing={5} w="full">
                      {/* Email Input */}
                      <Box w="full">
                        <Text
                          fontSize="sm"
                          color="warm.600"
                          mb={2}
                          fontWeight="500"
                        >
                          Email address
                        </Text>
                        <InputGroup>
                          <InputLeftElement pointerEvents="none">
                            <Icon as={FiMail} color="warm.400" />
                          </InputLeftElement>
                          <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            size="lg"
                            borderRadius="lg"
                            border="2px solid"
                            borderColor="warm.200"
                            bg="warm.50"
                            _focus={{
                              borderColor: "charcoal.500",
                              boxShadow: "0 0 0 3px rgba(26, 26, 26, 0.1)",
                            }}
                            _hover={{
                              borderColor: "warm.300",
                            }}
                            transition="all 0.2s"
                            required
                          />
                        </InputGroup>
                      </Box>

                      {/* Password Input */}
                      <Box w="full">
                        <Text
                          fontSize="sm"
                          color="warm.600"
                          mb={2}
                          fontWeight="500"
                        >
                          Password
                        </Text>
                        <InputGroup>
                          <InputLeftElement pointerEvents="none">
                            <Icon as={FiLock} color="warm.400" />
                          </InputLeftElement>
                          <Input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            size="lg"
                            borderRadius="lg"
                            border="2px solid"
                            borderColor="warm.200"
                            bg="warm.50"
                            _focus={{
                              borderColor: "charcoal.500",
                              boxShadow: "0 0 0 3px rgba(26, 26, 26, 0.1)",
                            }}
                            _hover={{
                              borderColor: "warm.300",
                            }}
                            transition="all 0.2s"
                            required
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            position="absolute"
                            right={2}
                            top="50%"
                            transform="translateY(-50%)"
                            onClick={() => setShowPassword(!showPassword)}
                            color="warm.400"
                            _hover={{ color: "charcoal.500" }}
                          >
                            <Icon as={showPassword ? FiEyeOff : FiEye} />
                          </Button>
                        </InputGroup>
                      </Box>
                    </VStack>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      colorScheme="charcoal"
                      size="lg"
                      w="full"
                      isLoading={loading}
                      loadingText="Signing in..."
                      borderRadius="lg"
                      fontWeight="600"
                      fontSize="md"
                      py={6}
                      bg="charcoal.500"
                      color="warm.50"
                      _hover={{
                        bg: "charcoal.600",
                        transform: "translateY(-2px)",
                        boxShadow: "xl",
                      }}
                      _active={{
                        transform: "translateY(0px)",
                      }}
                      transition="all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
                    >
                      Sign in
                    </Button>

                    {/* Divider */}
                    <HStack w="full">
                      <Divider />
                      <Text fontSize="sm" color="warm.500" px={4}>
                        or
                      </Text>
                      <Divider />
                    </HStack>

                    {/* Social Login Buttons */}
                    <VStack spacing={3} w="full">
                      <Button
                        variant="outline"
                        size="lg"
                        w="full"
                        borderRadius="lg"
                        borderColor="warm.300"
                        color="charcoal.500"
                        _hover={{
                          borderColor: "charcoal.500",
                          bg: "warm.100",
                          transform: "translateY(-1px)",
                        }}
                        transition="all 0.2s"
                      >
                        <HStack>
                          <Box
                            w={5}
                            h={5}
                            bgGradient="linear(to-r, warm.400, warm.600)"
                            borderRadius="sm"
                          />
                          <Text>Continue with Google</Text>
                        </HStack>
                      </Button>
                    </VStack>
                  </VStack>
                </form>
              </Box>
            </SlideFade>

            {/* Sign Up Link */}
            <Fade in={true} delay={0.8}>
              <Box textAlign="center">
                <Text color="warm.600">
                  Don't have an account?{" "}
                  <Link
                    href="/register"
                    color="charcoal.500"
                    fontWeight="600"
                    _hover={{
                      textDecoration: "underline",
                      color: "charcoal.600",
                    }}
                    transition="color 0.2s"
                  >
                    Create one now
                  </Link>
                </Text>
              </Box>
            </Fade>
          </VStack>
        </Fade>
      </Container>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
      `}</style>
    </Box>
  );
}
