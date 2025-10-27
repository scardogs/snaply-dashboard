import {
  Box,
  VStack,
  HStack,
  Text,
  Icon,
  Button,
  Divider,
  useColorModeValue,
  Collapse,
  useDisclosure,
  Tooltip,
  Badge,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import {
  FiHome,
  FiUsers,
  FiFolder,
  FiBarChart,
  FiSettings,
  FiBell,
  FiMail,
  FiCalendar,
  FiFileText,
  FiHelpCircle,
  FiChevronRight,
  FiChevronDown,
  FiMenu,
  FiX,
  FiUserPlus,
} from "react-icons/fi";

const Sidebar = ({ isOpen, onClose }) => {
  const bg = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const hoverBg = useColorModeValue("gray.50", "gray.700");
  const router = useRouter();

  const menuItems = [
    {
      label: "Dashboard",
      icon: FiHome,
      path: "/dashboard",
    },
    {
      label: "Projects",
      icon: FiFolder,
      path: "/projects",
      badge: "12",
    },
    {
      label: "Team",
      icon: FiUsers,
      path: "/team",
      badge: "5",
    },
    {
      label: "OnBoarding",
      icon: FiUserPlus,
      path: "/onboarding",
      badge: "New",
    },
    {
      label: "Messages",
      icon: FiMail,
      path: "/messages",
      badge: "3",
    },
    {
      label: "Calendar",
      icon: FiCalendar,
      path: "/calendar",
    },
    {
      label: "Reports",
      icon: FiFileText,
      path: "/reports",
    },
  ];

  const bottomItems = [
    {
      label: "Settings",
      icon: FiSettings,
      path: "/settings",
    },
    {
      label: "Help & Support",
      icon: FiHelpCircle,
      path: "/help",
    },
  ];

  const MenuItem = ({ item, isCollapsed = false }) => {
    const { isOpen: isSubOpen, onToggle } = useDisclosure();
    const isActive = router.pathname === item.path;

    const handleClick = () => {
      if (item.path && !item.children) {
        router.push(item.path);
      } else if (item.children) {
        onToggle();
      }
    };

    return (
      <Box>
        <Button
          variant="ghost"
          justifyContent={isCollapsed ? "center" : "flex-start"}
          w="full"
          h={12}
          px={isCollapsed ? 2 : 4}
          borderRadius="lg"
          bg={isActive ? "brand.50" : "transparent"}
          color={isActive ? "brand.600" : "gray.600"}
          fontWeight={isActive ? "600" : "500"}
          _hover={{
            bg: isActive ? "brand.100" : hoverBg,
            color: isActive ? "brand.700" : "gray.800",
          }}
          leftIcon={!isCollapsed ? <Icon as={item.icon} boxSize={5} /> : null}
          rightIcon={
            !isCollapsed && item.children ? (
              <Icon
                as={isSubOpen ? FiChevronDown : FiChevronRight}
                boxSize={4}
              />
            ) : null
          }
          onClick={handleClick}
          transition="all 0.2s"
        >
          {!isCollapsed && (
            <HStack justify="space-between" w="full">
              <Text>{item.label}</Text>
              {item.badge && (
                <Badge
                  colorScheme="brand"
                  borderRadius="full"
                  fontSize="xs"
                  px={2}
                  py={1}
                >
                  {item.badge}
                </Badge>
              )}
            </HStack>
          )}
          {isCollapsed && (
            <Tooltip label={item.label} placement="right" hasArrow>
              <Box>
                <Icon as={item.icon} boxSize={5} />
                {item.badge && (
                  <Badge
                    position="absolute"
                    top={-1}
                    right={-1}
                    colorScheme="brand"
                    borderRadius="full"
                    fontSize="xs"
                    minW={5}
                    h={5}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    {item.badge}
                  </Badge>
                )}
              </Box>
            </Tooltip>
          )}
        </Button>

        {item.children && !isCollapsed && (
          <Collapse in={isSubOpen} animateOpacity>
            <VStack spacing={1} pl={8} align="stretch">
              {item.children.map((child, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  justifyContent="flex-start"
                  h={10}
                  px={4}
                  borderRadius="lg"
                  color="gray.600"
                  fontWeight="400"
                  _hover={{
                    bg: hoverBg,
                    color: "gray.800",
                  }}
                  leftIcon={<Icon as={child.icon} boxSize={4} />}
                  onClick={() => router.push(child.path)}
                >
                  {child.label}
                </Button>
              ))}
            </VStack>
          </Collapse>
        )}
      </Box>
    );
  };

  return (
    <Box
      position="fixed"
      left={0}
      top={0}
      h="100vh"
      w={isOpen ? "280px" : "80px"}
      bg={bg}
      borderRight="1px solid"
      borderColor={borderColor}
      zIndex={20}
      transition="width 0.3s ease"
      boxShadow="lg"
    >
      {/* Header */}
      <Box p={4} borderBottom="1px solid" borderColor={borderColor}>
        <HStack justify={isOpen ? "space-between" : "center"}>
          {isOpen ? (
            <>
              <HStack spacing={3}>
                <Box p={2} borderRadius="lg" bg="brand.500" color="white">
                  <Icon as={FiHome} boxSize={5} />
                </Box>
                <VStack align="start" spacing={0}>
                  <Text fontWeight="700" fontSize="lg" color="gray.800">
                    Snaply
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    Dashboard
                  </Text>
                </VStack>
              </HStack>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                borderRadius="full"
                p={2}
                _hover={{ bg: "gray.100" }}
              >
                <Icon as={FiX} boxSize={4} />
              </Button>
            </>
          ) : (
            <Tooltip label="Snaply Dashboard" placement="right" hasArrow>
              <Box
                p={2}
                borderRadius="lg"
                bg="brand.500"
                color="white"
                cursor="pointer"
                onClick={onClose}
              >
                <Icon as={FiHome} boxSize={5} />
              </Box>
            </Tooltip>
          )}
        </HStack>
      </Box>

      {/* Navigation */}
      <VStack spacing={2} p={4} align="stretch" flex={1} overflowY="auto">
        {menuItems.map((item, index) => (
          <MenuItem key={index} item={item} isCollapsed={!isOpen} />
        ))}
      </VStack>

      {/* Bottom Section */}
      <Box p={4} borderTop="1px solid" borderColor={borderColor}>
        <VStack spacing={2} align="stretch">
          {bottomItems.map((item, index) => (
            <MenuItem key={index} item={item} isCollapsed={!isOpen} />
          ))}
        </VStack>
      </Box>
    </Box>
  );
};

export default Sidebar;
