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
  HStack,
  Icon,
  InputGroup,
  InputLeftElement,
  Divider,
  useColorModeValue,
  Fade,
  ScaleFade,
  SlideFade,
  Progress,
} from "@chakra-ui/react";
import { useAuth } from "../contexts/AuthContext";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheck,
} from "react-icons/fi";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register } = useAuth();
  const router = useRouter();
  const toast = useToast();

  const bgGradient = useColorModeValue(
    "linear(to-br, warm.50, warm.100, warm.200)",
    "linear(to-br, charcoal.900, charcoal.800)"
  );

  const cardBg = useColorModeValue("warm.50", "charcoal.800");
  const borderColor = useColorModeValue("warm.200", "charcoal.600");

  // Password strength calculation
  const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength += 1;
    if (password.match(/[a-z]/)) strength += 1;
    if (password.match(/[A-Z]/)) strength += 1;
    if (password.match(/[0-9]/)) strength += 1;
    if (password.match(/[^a-zA-Z0-9]/)) strength += 1;
    return strength;
  };

  const passwordStrength = getPasswordStrength(password);
  const strengthColors = ["red", "orange", "yellow", "blue", "green"];
  const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    const result = await register(email, password, name);

    if (result.success) {
      toast({
        title: "Account created! 🎉",
        description: "Welcome to Snaply Dashboard",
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
        left="-50%"
        width="200%"
        height="200%"
        opacity={0.1}
        bgGradient="radial(circle, warm.300 1px, transparent 1px)"
        bgSize="50px 50px"
        animation="float 20s ease-in-out infinite reverse"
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
                  <Icon as={FiUser} boxSize={8} color="charcoal.500" />
                </Box>
                <VStack spacing={2}>
                  <Heading
                    size="xl"
                    color="charcoal.500"
                    fontWeight="700"
                    letterSpacing="-0.02em"
                  >
                    Create account
                  </Heading>
                  <Text color="warm.600" fontSize="lg">
                    Join us and start your journey
                  </Text>
                </VStack>
              </VStack>
            </ScaleFade>

            {/* Register Form */}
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
                      {/* Name Input */}
                      <Box w="full">
                        <Text
                          fontSize="sm"
                          color="warm.600"
                          mb={2}
                          fontWeight="500"
                        >
                          Full name
                        </Text>
                        <InputGroup>
                          <InputLeftElement pointerEvents="none">
                            <Icon as={FiUser} color="warm.400" />
                          </InputLeftElement>
                          <Input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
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
                            placeholder="Create a password"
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
                            color="gray.400"
                            _hover={{ color: "brand.500" }}
                          >
                            <Icon as={showPassword ? FiEyeOff : FiEye} />
                          </Button>
                        </InputGroup>

                        {/* Password Strength Indicator */}
                        {password && (
                          <Box mt={2}>
                            <HStack justify="space-between" mb={1}>
                              <Text fontSize="xs" color="gray.500">
                                Password strength
                              </Text>
                              <Text
                                fontSize="xs"
                                color={`${
                                  strengthColors[passwordStrength - 1]
                                }.500`}
                              >
                                {strengthLabels[passwordStrength - 1] ||
                                  "Very Weak"}
                              </Text>
                            </HStack>
                            <Progress
                              value={(passwordStrength / 5) * 100}
                              colorScheme={
                                strengthColors[passwordStrength - 1] || "red"
                              }
                              size="sm"
                              borderRadius="full"
                              bg="gray.200"
                            />
                          </Box>
                        )}
                      </Box>

                      {/* Confirm Password Input */}
                      <Box w="full">
                        <Text
                          fontSize="sm"
                          color="warm.600"
                          mb={2}
                          fontWeight="500"
                        >
                          Confirm password
                        </Text>
                        <InputGroup>
                          <InputLeftElement pointerEvents="none">
                            <Icon as={FiLock} color="warm.400" />
                          </InputLeftElement>
                          <Input
                            type={showConfirmPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm your password"
                            size="lg"
                            borderRadius="lg"
                            border="2px solid"
                            borderColor={
                              confirmPassword && password === confirmPassword
                                ? "green.300"
                                : confirmPassword &&
                                  password !== confirmPassword
                                ? "red.300"
                                : "gray.200"
                            }
                            bg="white"
                            _focus={{
                              borderColor: "brand.500",
                              boxShadow: "0 0 0 3px rgba(14, 165, 233, 0.1)",
                            }}
                            _hover={{
                              borderColor: "brand.300",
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
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                            color="gray.400"
                            _hover={{ color: "brand.500" }}
                          >
                            <Icon as={showConfirmPassword ? FiEyeOff : FiEye} />
                          </Button>
                        </InputGroup>

                        {/* Password Match Indicator */}
                        {confirmPassword && (
                          <HStack mt={2} spacing={2}>
                            <Icon
                              as={FiCheck}
                              color={
                                password === confirmPassword
                                  ? "green.500"
                                  : "red.500"
                              }
                              boxSize={3}
                            />
                            <Text
                              fontSize="xs"
                              color={
                                password === confirmPassword
                                  ? "green.500"
                                  : "red.500"
                              }
                            >
                              {password === confirmPassword
                                ? "Passwords match"
                                : "Passwords do not match"}
                            </Text>
                          </HStack>
                        )}
                      </Box>
                    </VStack>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      colorScheme="charcoal"
                      size="lg"
                      w="full"
                      isLoading={loading}
                      loadingText="Creating account..."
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
                      isDisabled={
                        password !== confirmPassword || password.length < 6
                      }
                    >
                      Create account
                    </Button>

                    {/* Terms and Conditions */}
                    <Text fontSize="xs" color="gray.500" textAlign="center">
                      By creating an account, you agree to our{" "}
                      <Link color="brand.500" fontWeight="500">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link color="brand.500" fontWeight="500">
                        Privacy Policy
                      </Link>
                    </Text>
                  </VStack>
                </form>
              </Box>
            </SlideFade>

            {/* Sign In Link */}
            <Fade in={true} delay={0.8}>
              <Box textAlign="center">
                <Text color="warm.600">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    color="charcoal.500"
                    fontWeight="600"
                    _hover={{
                      textDecoration: "underline",
                      color: "charcoal.600",
                    }}
                    transition="color 0.2s"
                  >
                    Sign in here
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
