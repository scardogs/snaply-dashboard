import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Heading,
  Button,
  Card,
  CardBody,
  CardHeader,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Divider,
  useToast,
  Icon,
  Avatar,
  Badge,
  Progress,
  useColorModeValue,
  Fade,
  ScaleFade,
  SlideFade,
  Collapse,
  useDisclosure,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  Tooltip,
  Flex,
  Spacer,
} from "@chakra-ui/react";
import { useAuth } from "../contexts/AuthContext";
import {
  FiLogOut,
  FiBell,
  FiSettings,
  FiTrendingUp,
  FiUsers,
  FiFolder,
  FiActivity,
  FiPlus,
  FiChevronDown,
  FiMoreVertical,
  FiStar,
  FiCalendar,
  FiTarget,
  FiAward,
} from "react-icons/fi";

export default function Dashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const { isOpen, onToggle } = useDisclosure();

  const [stats, setStats] = useState({
    projects: 12,
    tasks: 8,
    team: 5,
    revenue: 45600,
  });

  const bgGradient = useColorModeValue(
    "linear(to-br, brand.50, gray.50)",
    "linear(to-br, gray.900, gray.800)"
  );

  const cardBg = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.600");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleLogout = () => {
    logout();
    toast({
      title: "See you later! 👋",
      description: "You've been logged out successfully",
      status: "info",
      duration: 2000,
      isClosable: true,
      position: "top-right",
    });
    router.push("/login");
  };

  if (loading) {
    return (
      <Box
        minH="100vh"
        bgGradient={bgGradient}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <VStack spacing={4}>
          <Box
            w={12}
            h={12}
            borderRadius="full"
            bgGradient="linear(to-r, brand.400, brand.600)"
            animation="pulse 2s infinite"
          />
          <Text color="gray.600" fontWeight="500">
            Loading your dashboard...
          </Text>
        </VStack>
      </Box>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <Box minH="100vh" bgGradient={bgGradient}>
      {/* Enhanced Header */}
      <Box
        bg={cardBg}
        shadow="lg"
        borderBottom="1px solid"
        borderColor={borderColor}
        position="sticky"
        top={0}
        zIndex={10}
        backdropFilter="blur(10px)"
      >
        <Container maxW="7xl" py={4}>
          <HStack justify="space-between">
            <HStack spacing={4}>
              <ScaleFade in={true} delay={0.2}>
                <VStack align="start" spacing={0}>
                  <Heading
                    size="lg"
                    color="gray.800"
                    fontWeight="700"
                    letterSpacing="-0.02em"
                  >
                    Dashboard
                  </Heading>
                  <Text color="gray.600" fontSize="sm">
                    Welcome back, {user.name || user.email} 👋
                  </Text>
                </VStack>
              </ScaleFade>
            </HStack>

            <HStack spacing={3}>
              <Tooltip label="Notifications" hasArrow>
                <IconButton
                  aria-label="Notifications"
                  icon={<Icon as={FiBell} />}
                  variant="ghost"
                  colorScheme="gray"
                  borderRadius="full"
                  _hover={{ bg: "brand.50", color: "brand.500" }}
                />
              </Tooltip>

              <Menu>
                <MenuButton
                  as={Button}
                  variant="ghost"
                  rightIcon={<Icon as={FiChevronDown} />}
                  borderRadius="full"
                  px={3}
                >
                  <HStack spacing={2}>
                    <Avatar
                      size="sm"
                      name={user.name || user.email}
                      bg="brand.500"
                      color="white"
                    />
                    <Text fontSize="sm" fontWeight="500">
                      {user.name || user.email.split("@")[0]}
                    </Text>
                  </HStack>
                </MenuButton>
                <MenuList>
                  <MenuItem icon={<Icon as={FiSettings} />}>Settings</MenuItem>
                  <MenuItem
                    icon={<Icon as={FiLogOut} />}
                    onClick={handleLogout}
                  >
                    Sign out
                  </MenuItem>
                </MenuList>
              </Menu>
            </HStack>
          </HStack>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxW="7xl" py={8}>
        <VStack spacing={8} align="stretch">
          {/* Stats Overview */}
          <Fade in={true} delay={0.4}>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
              <ScaleFade in={true} delay={0.5}>
                <Card
                  bg={cardBg}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={borderColor}
                  overflow="hidden"
                  position="relative"
                  _hover={{
                    transform: "translateY(-4px)",
                    boxShadow: "xl",
                  }}
                  transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                >
                  <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    height="4px"
                    bgGradient="linear(to-r, brand.400, brand.600)"
                  />
                  <CardBody p={6}>
                    <HStack justify="space-between" mb={4}>
                      <Box
                        p={3}
                        borderRadius="lg"
                        bg="brand.50"
                        color="brand.500"
                      >
                        <Icon as={FiFolder} boxSize={6} />
                      </Box>
                      <Icon as={FiTrendingUp} color="green.500" boxSize={4} />
                    </HStack>
                    <Stat>
                      <StatLabel
                        color="gray.600"
                        fontSize="sm"
                        fontWeight="500"
                      >
                        Total Projects
                      </StatLabel>
                      <StatNumber
                        color="gray.800"
                        fontSize="2xl"
                        fontWeight="700"
                      >
                        {stats.projects}
                      </StatNumber>
                      <StatHelpText color="green.500" fontSize="sm">
                        +2 from last month
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>
              </ScaleFade>

              <ScaleFade in={true} delay={0.6}>
                <Card
                  bg={cardBg}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={borderColor}
                  overflow="hidden"
                  position="relative"
                  _hover={{
                    transform: "translateY(-4px)",
                    boxShadow: "xl",
                  }}
                  transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                >
                  <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    height="4px"
                    bgGradient="linear(to-r, green.400, green.600)"
                  />
                  <CardBody p={6}>
                    <HStack justify="space-between" mb={4}>
                      <Box
                        p={3}
                        borderRadius="lg"
                        bg="green.50"
                        color="green.500"
                      >
                        <Icon as={FiTarget} boxSize={6} />
                      </Box>
                      <Badge colorScheme="blue" borderRadius="full" px={2}>
                        Active
                      </Badge>
                    </HStack>
                    <Stat>
                      <StatLabel
                        color="gray.600"
                        fontSize="sm"
                        fontWeight="500"
                      >
                        Active Tasks
                      </StatLabel>
                      <StatNumber
                        color="gray.800"
                        fontSize="2xl"
                        fontWeight="700"
                      >
                        {stats.tasks}
                      </StatNumber>
                      <StatHelpText color="blue.500" fontSize="sm">
                        3 due this week
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>
              </ScaleFade>

              <ScaleFade in={true} delay={0.7}>
                <Card
                  bg={cardBg}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={borderColor}
                  overflow="hidden"
                  position="relative"
                  _hover={{
                    transform: "translateY(-4px)",
                    boxShadow: "xl",
                  }}
                  transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                >
                  <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    height="4px"
                    bgGradient="linear(to-r, purple.400, purple.600)"
                  />
                  <CardBody p={6}>
                    <HStack justify="space-between" mb={4}>
                      <Box
                        p={3}
                        borderRadius="lg"
                        bg="purple.50"
                        color="purple.500"
                      >
                        <Icon as={FiUsers} boxSize={6} />
                      </Box>
                      <Badge colorScheme="green" borderRadius="full" px={2}>
                        All Active
                      </Badge>
                    </HStack>
                    <Stat>
                      <StatLabel
                        color="gray.600"
                        fontSize="sm"
                        fontWeight="500"
                      >
                        Team Members
                      </StatLabel>
                      <StatNumber
                        color="gray.800"
                        fontSize="2xl"
                        fontWeight="700"
                      >
                        {stats.team}
                      </StatNumber>
                      <StatHelpText color="purple.500" fontSize="sm">
                        All active
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>
              </ScaleFade>

              <ScaleFade in={true} delay={0.8}>
                <Card
                  bg={cardBg}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={borderColor}
                  overflow="hidden"
                  position="relative"
                  _hover={{
                    transform: "translateY(-4px)",
                    boxShadow: "xl",
                  }}
                  transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                >
                  <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    height="4px"
                    bgGradient="linear(to-r, orange.400, orange.600)"
                  />
                  <CardBody p={6}>
                    <HStack justify="space-between" mb={4}>
                      <Box
                        p={3}
                        borderRadius="lg"
                        bg="orange.50"
                        color="orange.500"
                      >
                        <Icon as={FiTrendingUp} boxSize={6} />
                      </Box>
                      <Icon as={FiTrendingUp} color="green.500" boxSize={4} />
                    </HStack>
                    <Stat>
                      <StatLabel
                        color="gray.600"
                        fontSize="sm"
                        fontWeight="500"
                      >
                        Revenue
                      </StatLabel>
                      <StatNumber
                        color="gray.800"
                        fontSize="2xl"
                        fontWeight="700"
                      >
                        ${stats.revenue.toLocaleString()}
                      </StatNumber>
                      <StatHelpText color="green.500" fontSize="sm">
                        +12% from last month
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>
              </ScaleFade>
            </SimpleGrid>
          </Fade>

          {/* Recent Activity & Quick Actions */}
          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={8}>
            {/* Recent Activity */}
            <SlideFade in={true} delay={0.9}>
              <Card
                bg={cardBg}
                borderRadius="xl"
                border="1px solid"
                borderColor={borderColor}
                overflow="hidden"
              >
                <CardHeader pb={4}>
                  <HStack justify="space-between">
                    <Heading size="md" color="gray.800" fontWeight="600">
                      Recent Activity
                    </Heading>
                    <Button
                      variant="ghost"
                      size="sm"
                      color="brand.500"
                      _hover={{ bg: "brand.50" }}
                    >
                      View All
                    </Button>
                  </HStack>
                </CardHeader>
                <Divider />
                <CardBody p={0}>
                  <VStack spacing={0} align="stretch">
                    {[
                      {
                        icon: FiAward,
                        title: "Project Alpha completed",
                        description: "Design phase finished successfully",
                        time: "2 hours ago",
                        color: "green",
                      },
                      {
                        icon: FiUsers,
                        title: "New team member added",
                        description: "Sarah Johnson joined the team",
                        time: "1 day ago",
                        color: "blue",
                      },
                      {
                        icon: FiCalendar,
                        title: "Budget review scheduled",
                        description: "Q4 budget meeting next week",
                        time: "3 days ago",
                        color: "purple",
                      },
                    ].map((activity, index) => (
                      <Box
                        key={index}
                        p={6}
                        borderBottom={index < 2 ? "1px solid" : "none"}
                        borderColor={borderColor}
                        _hover={{ bg: "gray.50" }}
                        transition="background 0.2s"
                      >
                        <HStack spacing={4}>
                          <Box
                            p={2}
                            borderRadius="lg"
                            bg={`${activity.color}.50`}
                            color={`${activity.color}.500`}
                          >
                            <Icon as={activity.icon} boxSize={4} />
                          </Box>
                          <VStack align="start" spacing={1} flex={1}>
                            <Text fontWeight="600" color="gray.800">
                              {activity.title}
                            </Text>
                            <Text fontSize="sm" color="gray.600">
                              {activity.description}
                            </Text>
                          </VStack>
                          <Text fontSize="sm" color="gray.500">
                            {activity.time}
                          </Text>
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
                </CardBody>
              </Card>
            </SlideFade>

            {/* Quick Actions */}
            <SlideFade in={true} delay={1.0}>
              <Card
                bg={cardBg}
                borderRadius="xl"
                border="1px solid"
                borderColor={borderColor}
                overflow="hidden"
              >
                <CardHeader pb={4}>
                  <Heading size="md" color="gray.800" fontWeight="600">
                    Quick Actions
                  </Heading>
                </CardHeader>
                <Divider />
                <CardBody p={6}>
                  <VStack spacing={4}>
                    <Button
                      variant="outline"
                      colorScheme="brand"
                      size="lg"
                      w="full"
                      borderRadius="lg"
                      fontWeight="500"
                      leftIcon={<Icon as={FiPlus} />}
                      _hover={{
                        transform: "translateY(-2px)",
                        boxShadow: "lg",
                        bg: "brand.50",
                      }}
                      transition="all 0.2s"
                    >
                      Create New Project
                    </Button>
                    <Button
                      variant="outline"
                      colorScheme="green"
                      size="lg"
                      w="full"
                      borderRadius="lg"
                      fontWeight="500"
                      leftIcon={<Icon as={FiUsers} />}
                      _hover={{
                        transform: "translateY(-2px)",
                        boxShadow: "lg",
                        bg: "green.50",
                      }}
                      transition="all 0.2s"
                    >
                      Add Team Member
                    </Button>
                    <Button
                      variant="outline"
                      colorScheme="purple"
                      size="lg"
                      w="full"
                      borderRadius="lg"
                      fontWeight="500"
                      leftIcon={<Icon as={FiActivity} />}
                      _hover={{
                        transform: "translateY(-2px)",
                        boxShadow: "lg",
                        bg: "purple.50",
                      }}
                      transition="all 0.2s"
                    >
                      View Analytics
                    </Button>
                  </VStack>
                </CardBody>
              </Card>
            </SlideFade>
          </SimpleGrid>

          {/* Project Progress */}
          <Fade in={true} delay={1.1}>
            <Card
              bg={cardBg}
              borderRadius="xl"
              border="1px solid"
              borderColor={borderColor}
              overflow="hidden"
            >
              <CardHeader>
                <Heading size="md" color="gray.800" fontWeight="600">
                  Project Progress
                </Heading>
              </CardHeader>
              <Divider />
              <CardBody p={6}>
                <VStack spacing={6}>
                  {[
                    { name: "Website Redesign", progress: 85, color: "brand" },
                    {
                      name: "Mobile App Development",
                      progress: 60,
                      color: "green",
                    },
                    {
                      name: "Database Migration",
                      progress: 30,
                      color: "purple",
                    },
                  ].map((project, index) => (
                    <Box key={index} w="full">
                      <HStack justify="space-between" mb={2}>
                        <Text fontWeight="500" color="gray.800">
                          {project.name}
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                          {project.progress}%
                        </Text>
                      </HStack>
                      <Progress
                        value={project.progress}
                        colorScheme={project.color}
                        size="lg"
                        borderRadius="full"
                        bg="gray.200"
                      />
                    </Box>
                  ))}
                </VStack>
              </CardBody>
            </Card>
          </Fade>
        </VStack>
      </Container>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </Box>
  );
}
