import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Box,
  VStack,
  HStack,
  Text,
  Heading,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  useToast,
  useColorModeValue,
  Fade,
  ScaleFade,
  SlideFade,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  Icon,
  Badge,
  Tooltip,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Alert,
  AlertIcon,
  Spinner,
  Center,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useBreakpointValue,
  IconButton,
  InputGroup,
  InputRightElement,
  Flex,
  Grid,
  GridItem,
} from "@chakra-ui/react";
import { useAuth } from "../contexts/AuthContext";
import Sidebar from "../components/Sidebar";
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiEye,
  FiMoreVertical,
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiMenu,
  FiSave,
  FiCopy,
  FiPaste,
  FiDownload,
  FiUpload,
  FiFilter,
  FiSearch,
  FiArrowUp,
  FiArrowDown,
  FiColumns,
  FiGrid,
  FiRefreshCw,
  FiChevronDown,
  FiChevronRight,
  FiChevronLeft,
  FiChevronUp,
  FiMove,
} from "react-icons/fi";

export default function OnBoarding() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isSidebarOpen, onToggle: onSidebarToggle } = useDisclosure({
    defaultIsOpen: true,
  });
  const { isOpen: isMobileSidebarOpen, onToggle: onMobileSidebarToggle } =
    useDisclosure();
  const [onboardingData, setOnboardingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState(null);
  const [editingCell, setEditingCell] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [filterConfig, setFilterConfig] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [dynamicColumns, setDynamicColumns] = useState([]);
  const [isAddColumnOpen, setIsAddColumnOpen] = useState(false);
  const [newColumnData, setNewColumnData] = useState({
    name: "",
    type: "text",
    defaultValue: "",
  });
  const [columnOrder, setColumnOrder] = useState([
    "name",
    "email",
    "department",
    "position",
    "startDate",
    "status",
  ]);

  // Modal columns for main table
  const [modalColumns, setModalColumns] = useState([]);

  // Row modal states
  const {
    isOpen: isRowModalOpen,
    onOpen: onRowModalOpen,
    onClose: onRowModalClose,
  } = useDisclosure();
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [modalTableData, setModalTableData] = useState([]);
  const [modalDynamicColumns, setModalDynamicColumns] = useState([]);
  const [modalColumnOrder, setModalColumnOrder] = useState([
    "field1",
    "field2",
    "field3",
  ]);
  const [modalEditingCell, setModalEditingCell] = useState(null);
  const [modalSelectedRows, setModalSelectedRows] = useState([]);
  const [isModalAddColumnOpen, setIsModalAddColumnOpen] = useState(false);
  const [modalNewColumnData, setModalNewColumnData] = useState({
    name: "",
    type: "text",
    defaultValue: "",
  });

  // Multiple modals per row states
  const [rowModals, setRowModals] = useState({}); // { rowId: [{ id, name, data, columns, ... }] }
  const [activeModalId, setActiveModalId] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newModalData, setNewModalData] = useState({
    name: "",
    description: "",
  });

  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    startDate: "",
    status: "pending",
    notes: "",
  });

  const bgGradient = useColorModeValue(
    "linear(to-br, warm.50, warm.100, warm.200)",
    "linear(to-br, charcoal.900, charcoal.800)"
  );

  const cardBg = useColorModeValue("warm.50", "charcoal.800");
  const borderColor = useColorModeValue("warm.200", "charcoal.600");
  const isMobile = useBreakpointValue({ base: true, lg: false });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    } else if (user) {
      setLoading(true);
      loadOnboardingDataWithOrder();
      loadTableConfig();
      loadModalData();
    }
  }, [user, authLoading, router]);

  const fetchOnboardingData = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/onboarding");
      const data = await response.json();

      if (response.ok) {
        setOnboardingData(data);
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch onboarding data",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    } catch (error) {
      console.error("Error fetching onboarding data:", error);
      toast({
        title: "Error",
        description: "Network error occurred",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Load onboarding data with row order
  const loadOnboardingDataWithOrder = async () => {
    try {
      // Load both data and config
      const [dataResponse, configResponse] = await Promise.all([
        fetch("/api/onboarding"),
        fetch("/api/onboarding/config"),
      ]);

      const data = await dataResponse.json();
      const config = await configResponse.json();

      if (dataResponse.ok && configResponse.ok) {
        // If we have a saved row order, sort the data accordingly
        if (config.rowOrder && config.rowOrder.length > 0) {
          const orderedData = [];
          const dataMap = new Map(data.map((item) => [item._id, item]));

          // Add items in the saved order
          config.rowOrder.forEach((id) => {
            if (dataMap.has(id)) {
              orderedData.push(dataMap.get(id));
              dataMap.delete(id);
            }
          });

          // Add any remaining items (new items not in the saved order)
          dataMap.forEach((item) => orderedData.push(item));

          setOnboardingData(orderedData);
        } else {
          setOnboardingData(data);
        }
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch data",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    } catch (error) {
      console.error("Error loading data with order:", error);
      toast({
        title: "Error",
        description: "Network error occurred",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Load table configuration from database
  const loadTableConfig = async () => {
    try {
      console.log("🔍 FRONTEND: Loading table configuration...");
      const response = await fetch("/api/onboarding/config");
      const config = await response.json();

      if (response.ok) {
        console.log("✅ FRONTEND: Column arrangement loaded:", {
          columnOrder: config.columnOrder,
          rowOrder: config.rowOrder,
          dynamicColumns: config.dynamicColumns?.length || 0,
          modalColumns: config.modalColumns?.length || 0,
        });
        setColumnOrder(
          config.columnOrder || [
            "name",
            "email",
            "department",
            "position",
            "startDate",
            "status",
          ]
        );
        setDynamicColumns(config.dynamicColumns || []);
        setModalColumns(config.modalColumns || []);
      } else {
        console.log("❌ FRONTEND: Failed to load table config");
      }
    } catch (error) {
      console.error("❌ FRONTEND: Error loading table config:", error);
    }
  };

  // Save table configuration to database
  const saveTableConfig = async () => {
    try {
      console.log("💾 FRONTEND: Saving table configuration...");
      console.log("📊 FRONTEND: Current state:", {
        columnOrder,
        dynamicColumns: dynamicColumns?.length || 0,
        modalColumns: modalColumns?.length || 0,
      });

      const response = await fetch("/api/onboarding/config", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          columnOrder,
          dynamicColumns,
          modalColumns,
        }),
      });

      const result = await response.json();
      console.log("✅ FRONTEND: Save result:", result);

      if (!response.ok) {
        throw new Error(result.message || "Failed to save table config");
      }
    } catch (error) {
      console.error("❌ FRONTEND: Error saving table config:", error);
      toast({
        title: "Save Error",
        description: `Failed to save table configuration: ${error.message}`,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Save table configuration with row order
  const saveTableConfigWithRowOrder = async (
    rowOrder,
    newColumnOrder = null
  ) => {
    try {
      console.log("💾 FRONTEND: Saving table configuration WITH ROW ORDER...");
      const columnOrderToSave = newColumnOrder || columnOrder;
      console.log("📊 FRONTEND: Complete state being saved:", {
        columnOrder: columnOrderToSave,
        dynamicColumns: dynamicColumns?.length || 0,
        modalColumns: modalColumns?.length || 0,
        rowOrder: rowOrder?.length || 0,
      });

      const response = await fetch("/api/onboarding/config", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          columnOrder: columnOrderToSave,
          dynamicColumns,
          modalColumns,
          rowOrder,
        }),
      });

      const result = await response.json();
      console.log("✅ FRONTEND: Complete save result:", result);

      if (!response.ok) {
        throw new Error(result.message || "Failed to save table config");
      }
    } catch (error) {
      console.error(
        "❌ FRONTEND: Error saving table config with row order:",
        error
      );
      toast({
        title: "Save Error",
        description: `Failed to save table configuration: ${error.message}`,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Load modal data from database
  const loadModalData = async () => {
    try {
      const response = await fetch("/api/onboarding/modals");
      const modals = await response.json();

      if (response.ok) {
        setRowModals(modals);
      }
    } catch (error) {
      console.error("Error loading modal data:", error);
    }
  };

  // Save modal data to database
  const saveModalData = async (rowId, modalData) => {
    try {
      await fetch("/api/onboarding/modals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rowId,
          modalData,
        }),
      });
    } catch (error) {
      console.error("Error saving modal data:", error);
    }
  };

  // Delete modal data from database
  const deleteModalData = async (rowId, modalId) => {
    try {
      await fetch(`/api/onboarding/modals?rowId=${rowId}&modalId=${modalId}`, {
        method: "DELETE",
      });
    } catch (error) {
      console.error("Error deleting modal data:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingItem
        ? `/api/onboarding/${editingItem._id}`
        : "/api/onboarding";
      const method = editingItem ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast({
          title: editingItem ? "Updated!" : "Created!",
          description: `Onboarding ${
            editingItem ? "updated" : "created"
          } successfully`,
          status: "success",
          duration: 3000,
          isClosable: true,
        });
        loadOnboardingDataWithOrder();

        // If it's a new item, save the updated row order
        if (!editingItem) {
          setTimeout(() => {
            // Get the updated data after reload
            fetch("/api/onboarding")
              .then((response) => response.json())
              .then((data) => {
                const rowOrder = data.map((item) => item._id);
                saveTableConfigWithRowOrder(rowOrder);
              })
              .catch((error) =>
                console.error("Error fetching updated data:", error)
              );
          }, 200);
        }

        handleClose();
      } else {
        toast({
          title: "Error",
          description: data.message || "Operation failed",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Error",
        description: "Network error occurred",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      email: item.email,
      phone: item.phone,
      department: item.department,
      position: item.position,
      startDate: item.startDate,
      status: item.status,
      notes: item.notes,
    });
    onOpen();
  };

  const handleDelete = async (id) => {
    if (
      window.confirm("Are you sure you want to delete this onboarding record?")
    ) {
      try {
        const response = await fetch(`/api/onboarding/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          toast({
            title: "Deleted!",
            description: "Onboarding record deleted successfully",
            status: "success",
            duration: 3000,
            isClosable: true,
          });
          fetchOnboardingData();
        } else {
          toast({
            title: "Error",
            description: "Failed to delete record",
            status: "error",
            duration: 3000,
            isClosable: true,
          });
        }
      } catch (error) {
        console.error("Error:", error);
        toast({
          title: "Error",
          description: "Network error occurred",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    }
  };

  const handleClose = () => {
    setEditingItem(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "",
      position: "",
      startDate: "",
      status: "pending",
      notes: "",
    });
    onClose();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "green";
      case "in-progress":
        return "blue";
      case "pending":
        return "orange";
      default:
        return "gray";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return FiCheckCircle;
      case "in-progress":
        return FiClock;
      case "pending":
        return FiXCircle;
      default:
        return FiClock;
    }
  };

  // Google Sheets-like functions
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const handleCellEdit = (rowId, field, value) => {
    setOnboardingData((prev) =>
      prev.map((item) =>
        item._id === rowId ? { ...item, [field]: value } : item
      )
    );
    setEditingCell(null);

    // Save the updated data to database
    setTimeout(async () => {
      try {
        const updatedItem = onboardingData.find((item) => item._id === rowId);
        if (updatedItem) {
          const response = await fetch(`/api/onboarding/${rowId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              ...updatedItem,
              [field]: value,
              updatedAt: new Date(),
            }),
          });
        }
      } catch (error) {
        console.error("Error saving cell edit:", error);
      }
    }, 100);
  };

  const handleRowSelect = (rowId) => {
    setSelectedRows((prev) =>
      prev.includes(rowId)
        ? prev.filter((id) => id !== rowId)
        : [...prev, rowId]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === filteredData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredData.map((item) => item._id));
    }
  };

  // Dynamic column management functions
  const handleAddColumn = () => {
    if (newColumnData.name.trim()) {
      const newColumn = {
        id: `custom_${Date.now()}`,
        name: newColumnData.name.trim(),
        type: newColumnData.type,
        defaultValue: newColumnData.defaultValue,
      };

      setDynamicColumns((prev) => [...prev, newColumn]);

      // Add the new column to all existing rows
      setOnboardingData((prev) =>
        prev.map((item) => ({
          ...item,
          [newColumn.id]: newColumn.defaultValue,
        }))
      );

      // Save configuration to database
      setTimeout(() => {
        const currentRowOrder = onboardingData.map((item) => item._id);
        saveTableConfigWithRowOrder(currentRowOrder);
      }, 100);

      setNewColumnData({ name: "", type: "text", defaultValue: "" });
      setIsAddColumnOpen(false);

      toast({
        title: "Column Added!",
        description: `New column "${newColumn.name}" has been added`,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    }
  };

  const handleDeleteColumn = (columnId) => {
    setDynamicColumns((prev) => prev.filter((col) => col.id !== columnId));

    // Remove the column from all existing rows
    setOnboardingData((prev) =>
      prev.map((item) => {
        const { [columnId]: removed, ...rest } = item;
        return rest;
      })
    );

    // Save configuration to database
    setTimeout(() => {
      const currentRowOrder = onboardingData.map((item) => item._id);
      saveTableConfigWithRowOrder(currentRowOrder);
    }, 100);

    toast({
      title: "Column Deleted!",
      description: "Column has been removed from the table",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  // Multiple modals per row handlers
  const handleCreateNewModal = (rowId) => {
    if (!newModalData.name.trim()) return;

    const modalId = `modal_${Date.now()}`;
    const newModal = {
      id: modalId,
      name: newModalData.name,
      description: newModalData.description,
      data: [
        { id: 1, field1: "Item 1", field2: "Active", field3: "High" },
        { id: 2, field1: "Item 2", field2: "Inactive", field3: "Medium" },
      ],
      dynamicColumns: [],
      columnOrder: ["field1", "field2", "field3"],
      editingCell: null,
      selectedRows: [],
      createdAt: new Date(),
    };

    setRowModals((prev) => ({
      ...prev,
      [rowId]: [...(prev[rowId] || []), newModal],
    }));

    // Add modal column to main table
    const modalColumn = {
      id: modalId,
      name: newModalData.name,
      type: "modal",
      description: newModalData.description,
      rowId: rowId,
    };

    setModalColumns((prev) => [...prev, modalColumn]);

    // Add modal data to all rows
    setOnboardingData((prevData) => {
      return prevData.map((row) => ({
        ...row,
        [modalId]: row._id === rowId ? "Has Data" : "No Data",
      }));
    });

    // Save modal data to database
    setTimeout(() => {
      saveModalData(rowId, newModal);
      const currentRowOrder = onboardingData.map((item) => item._id);
      saveTableConfigWithRowOrder(currentRowOrder);
    }, 100);

    setNewModalData({ name: "", description: "" });
    setIsCreateModalOpen(false);

    toast({
      title: "Modal Created!",
      description: `"${newModalData.name}" modal created successfully`,
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  const handleOpenModal = (rowId, modalId) => {
    setSelectedRowData(onboardingData.find((row) => row._id === rowId));
    setActiveModalId(modalId);
    onRowModalOpen();
  };

  const handleDeleteModal = (rowId, modalId) => {
    setRowModals((prev) => ({
      ...prev,
      [rowId]: prev[rowId]?.filter((modal) => modal.id !== modalId) || [],
    }));

    // Remove modal column from main table
    setModalColumns((prev) => prev.filter((col) => col.id !== modalId));

    // Remove modal data from all rows
    setOnboardingData((prevData) => {
      return prevData.map((row) => {
        const { [modalId]: removed, ...rest } = row;
        return rest;
      });
    });

    // Delete modal data from database
    setTimeout(() => {
      deleteModalData(rowId, modalId);
      const currentRowOrder = onboardingData.map((item) => item._id);
      saveTableConfigWithRowOrder(currentRowOrder);
    }, 100);

    toast({
      title: "Modal Deleted!",
      description: "Modal removed successfully",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  const getCurrentModal = () => {
    if (!selectedRowData || !activeModalId) return null;
    return rowModals[selectedRowData._id]?.find(
      (modal) => modal.id === activeModalId
    );
  };

  const updateCurrentModal = (updates) => {
    if (!selectedRowData || !activeModalId) return;

    setRowModals((prev) => ({
      ...prev,
      [selectedRowData._id]:
        prev[selectedRowData._id]?.map((modal) =>
          modal.id === activeModalId ? { ...modal, ...updates } : modal
        ) || [],
    }));
  };

  // Row modal handlers
  const handleOpenRowModal = (rowData) => {
    setSelectedRowData(rowData);
    // Initialize modal table with sample data
    setModalTableData([
      {
        id: 1,
        field1: "Task 1",
        field2: "In Progress",
        field3: "High Priority",
      },
      {
        id: 2,
        field1: "Task 2",
        field2: "Completed",
        field3: "Medium Priority",
      },
      { id: 3, field1: "Task 3", field2: "Pending", field3: "Low Priority" },
    ]);
    setModalDynamicColumns([]);
    setModalColumnOrder(["field1", "field2", "field3"]);
    setModalEditingCell(null);
    setModalSelectedRows([]);
    onRowModalOpen();
  };

  const handleModalCellEdit = (rowId, columnKey, value) => {
    setModalTableData((prevData) =>
      prevData.map((row) =>
        row.id === rowId ? { ...row, [columnKey]: value } : row
      )
    );
    setModalEditingCell(null);
  };

  const handleModalRowSelect = (rowId) => {
    setModalSelectedRows((prev) =>
      prev.includes(rowId)
        ? prev.filter((id) => id !== rowId)
        : [...prev, rowId]
    );
  };

  const handleModalSelectAll = () => {
    if (modalSelectedRows.length === modalTableData.length) {
      setModalSelectedRows([]);
    } else {
      setModalSelectedRows(modalTableData.map((row) => row.id));
    }
  };

  const handleModalAddColumn = () => {
    if (!modalNewColumnData.name.trim()) return;

    const newColumn = {
      id: `modal_col_${Date.now()}`,
      name: modalNewColumnData.name,
      type: modalNewColumnData.type,
      defaultValue: modalNewColumnData.defaultValue,
    };

    setModalDynamicColumns((prev) => [...prev, newColumn]);

    // Add default value to all existing rows
    setModalTableData((prevData) =>
      prevData.map((row) => ({
        ...row,
        [newColumn.id]: modalNewColumnData.defaultValue,
      }))
    );

    setModalNewColumnData({ name: "", type: "text", defaultValue: "" });
    setIsModalAddColumnOpen(false);

    toast({
      title: "Column Added!",
      description: `Column "${modalNewColumnData.name}" added successfully`,
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  const handleModalDeleteColumn = (columnId) => {
    setModalDynamicColumns((prev) => prev.filter((col) => col.id !== columnId));
    setModalTableData((prevData) =>
      prevData.map((row) => {
        const newRow = { ...row };
        delete newRow[columnId];
        return newRow;
      })
    );

    toast({
      title: "Column Deleted!",
      description: "Column removed successfully",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  const handleModalDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      // Handle column reordering
      if (active.id.toString().startsWith("modal-column-")) {
        const oldIndex = modalColumnOrder.indexOf(
          active.id.toString().replace("modal-column-", "")
        );
        const newIndex = modalColumnOrder.indexOf(
          over.id.toString().replace("modal-column-", "")
        );

        if (oldIndex !== -1 && newIndex !== -1) {
          const newColumnOrder = arrayMove(
            modalColumnOrder,
            oldIndex,
            newIndex
          );
          setModalColumnOrder(newColumnOrder);

          // Reorder the data in all rows to match the new column order
          setModalTableData((prevData) => {
            return prevData.map((row) => {
              const reorderedRow = {};
              // Add columns in the new order
              newColumnOrder.forEach((columnKey) => {
                reorderedRow[columnKey] = row[columnKey];
              });
              // Add dynamic columns
              modalDynamicColumns.forEach((column) => {
                reorderedRow[column.id] = row[column.id];
              });
              // Add other properties
              reorderedRow.id = row.id;
              return reorderedRow;
            });
          });
        }
      }
      // Handle row reordering
      else if (active.id.toString().startsWith("modal-row-")) {
        setModalTableData((items) => {
          const oldIndex = items.findIndex(
            (item) => `modal-row-${item.id}` === active.id
          );
          const newIndex = items.findIndex(
            (item) => `modal-row-${item.id}` === over.id
          );
          return arrayMove(items, oldIndex, newIndex);
        });
      }
    }
  };

  // Drag and drop handlers
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      // Handle column reordering
      if (active.id.toString().startsWith("column-")) {
        console.log("🔄 FRONTEND: Column drag detected!");
        const oldIndex = columnOrder.indexOf(
          active.id.toString().replace("column-", "")
        );
        const newIndex = columnOrder.indexOf(
          over.id.toString().replace("column-", "")
        );

        console.log("📊 FRONTEND: Column reorder details:", {
          activeColumn: active.id.toString().replace("column-", ""),
          overColumn: over.id.toString().replace("column-", ""),
          oldIndex,
          newIndex,
          currentColumnOrder: columnOrder,
        });

        if (oldIndex !== -1 && newIndex !== -1) {
          const newColumnOrder = arrayMove(columnOrder, oldIndex, newIndex);
          console.log("✅ FRONTEND: New column order:", newColumnOrder);
          setColumnOrder(newColumnOrder);

          // Reorder the data in all rows to match the new column order
          setOnboardingData((prevData) => {
            return prevData.map((row) => {
              const reorderedRow = {};
              // Add columns in the new order
              newColumnOrder.forEach((columnKey) => {
                reorderedRow[columnKey] = row[columnKey];
              });
              // Add dynamic columns
              dynamicColumns.forEach((column) => {
                reorderedRow[column.id] = row[column.id];
              });
              // Add modal columns
              modalColumns.forEach((column) => {
                reorderedRow[column.id] = row[column.id];
              });
              // Add other properties
              reorderedRow._id = row._id;
              reorderedRow.createdAt = row.createdAt;
              reorderedRow.updatedAt = row.updatedAt;
              return reorderedRow;
            });
          });

          // Save configuration to database
          setTimeout(() => {
            console.log("💾 FRONTEND: Saving column arrangement after drag...");
            const currentRowOrder = onboardingData.map((item) => item._id);
            console.log("📊 FRONTEND: About to save:", {
              newColumnOrder,
              currentRowOrder: currentRowOrder?.length || 0,
            });
            saveTableConfigWithRowOrder(currentRowOrder, newColumnOrder);
          }, 100);

          toast({
            title: "Column Reordered!",
            description: `Column moved to new position`,
            status: "success",
            duration: 2000,
            isClosable: true,
          });
        }
      }
      // Handle row reordering
      else if (active.id.toString().startsWith("row-")) {
        setOnboardingData((items) => {
          const oldIndex = items.findIndex(
            (item) => `row-${item._id}` === active.id
          );
          const newIndex = items.findIndex(
            (item) => `row-${item._id}` === over.id
          );
          const newOrder = arrayMove(items, oldIndex, newIndex);

          // Save row order to database
          setTimeout(() => {
            const rowOrder = newOrder.map((item) => item._id);
            saveTableConfigWithRowOrder(rowOrder);
          }, 100);

          return newOrder;
        });

        toast({
          title: "Row Reordered!",
          description: `Row moved to new position`,
          status: "success",
          duration: 2000,
          isClosable: true,
        });
      }
    }
  };

  // Sortable Column Header Component
  const SortableColumnHeader = ({ columnKey, children }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: `column-${columnKey}` });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <Th
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        color="gray.700"
        fontWeight="600"
        fontSize="xs"
        textTransform="uppercase"
        letterSpacing="wider"
        p={2}
        borderRight="1px solid"
        borderColor="gray.300"
        cursor="grab"
        _hover={{ bg: "gray.200" }}
        onClick={() => handleSort(columnKey)}
        position="relative"
      >
        <HStack spacing={1} justify="space-between">
          <HStack spacing={1}>
            {children}
            {sortConfig.key === columnKey && (
              <Icon
                as={sortConfig.direction === "asc" ? FiArrowUp : FiArrowDown}
                boxSize={3}
              />
            )}
          </HStack>
        </HStack>
      </Th>
    );
  };

  // Modal Sortable Column Header Component
  const ModalSortableColumnHeader = ({ columnKey, children }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: `modal-column-${columnKey}` });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <Th
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        color="gray.700"
        fontWeight="600"
        fontSize="xs"
        textTransform="uppercase"
        letterSpacing="wider"
        p={2}
        borderRight="1px solid"
        borderColor="gray.300"
        bg="gray.100"
        cursor="grab"
        _active={{ cursor: "grabbing" }}
        _hover={{ bg: "gray.200" }}
      >
        <HStack spacing={1} justify="space-between">
          <HStack spacing={1}>{children}</HStack>
        </HStack>
      </Th>
    );
  };

  // Sortable Row Component
  const SortableRow = ({ item, children }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: `row-${item._id}` });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <Tr
        ref={setNodeRef}
        style={style}
        {...attributes}
        bg={selectedRows.includes(item._id) ? "blue.50" : "white"}
        _hover={{
          bg: selectedRows.includes(item._id) ? "blue.100" : "gray.50",
        }}
        borderBottom="1px solid"
        borderColor="gray.200"
      >
        <Td
          p={2}
          borderRight="1px solid"
          borderColor="gray.300"
          bg={selectedRows.includes(item._id) ? "blue.50" : "white"}
        >
          <HStack spacing={2}>
            <Icon
              as={FiMenu}
              boxSize={3}
              color="gray.400"
              cursor="grab"
              _active={{ cursor: "grabbing" }}
              {...listeners}
            />
            <input
              type="checkbox"
              checked={selectedRows.includes(item._id)}
              onChange={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleRowSelect(item._id);
              }}
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
              }}
              onMouseDown={(e) => e.stopPropagation()}
              style={{ margin: 0, pointerEvents: "auto" }}
            />
          </HStack>
        </Td>
        {children}
      </Tr>
    );
  };

  // Modal Sortable Row Component
  const ModalSortableRow = ({ item, children }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: `modal-row-${item.id}` });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <Tr
        ref={setNodeRef}
        style={style}
        {...attributes}
        bg={modalSelectedRows.includes(item.id) ? "blue.50" : "white"}
        _hover={{
          bg: modalSelectedRows.includes(item.id) ? "blue.100" : "gray.50",
        }}
        borderBottom="1px solid"
        borderColor="gray.200"
      >
        <Td
          p={2}
          borderRight="1px solid"
          borderColor="gray.300"
          bg={modalSelectedRows.includes(item.id) ? "blue.50" : "white"}
        >
          <HStack spacing={2}>
            <Icon
              as={FiMenu}
              boxSize={3}
              color="gray.400"
              cursor="grab"
              _active={{ cursor: "grabbing" }}
              {...listeners}
            />
            <input
              type="checkbox"
              checked={modalSelectedRows.includes(item.id)}
              onChange={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleModalRowSelect(item.id);
              }}
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
              }}
              onMouseDown={(e) => e.stopPropagation()}
              style={{ margin: 0, pointerEvents: "auto" }}
            />
          </HStack>
        </Td>
        {children}
      </Tr>
    );
  };

  const filteredData = onboardingData
    .filter((item) => {
      if (searchTerm) {
        return Object.values(item).some((value) =>
          value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (!sortConfig.key) return 0;
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (sortConfig.direction === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

  if (authLoading || loading) {
    return (
      <Box minH="100vh" bgGradient={bgGradient}>
        <Center h="100vh">
          <VStack spacing={4}>
            <Spinner size="xl" color="charcoal.500" />
            <Text color="warm.600">Loading onboarding data...</Text>
          </VStack>
        </Center>
      </Box>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <Box minH="100vh" bgGradient={bgGradient}>
      {/* Desktop Sidebar */}
      {!isMobile && (
        <Sidebar isOpen={isSidebarOpen} onClose={onSidebarToggle} />
      )}

      {/* Mobile Sidebar Drawer */}
      <Drawer
        isOpen={isMobileSidebarOpen}
        placement="left"
        onClose={onMobileSidebarToggle}
        size="sm"
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>
            <HStack spacing={3}>
              <Box p={2} borderRadius="lg" bg="charcoal.500" color="warm.50">
                <Icon as={FiUser} boxSize={5} />
              </Box>
              <VStack align="start" spacing={0}>
                <Text fontWeight="700" fontSize="lg" color="charcoal.500">
                  Snaply
                </Text>
                <Text fontSize="xs" color="warm.500">
                  OnBoarding
                </Text>
              </VStack>
            </HStack>
          </DrawerHeader>
          <DrawerBody p={0}>
            <Sidebar isOpen={true} onClose={onMobileSidebarToggle} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Main Content */}
      <Box
        ml={isMobile ? 0 : isSidebarOpen ? "280px" : "80px"}
        transition="margin-left 0.3s ease"
        minH="calc(100vh - 80px)"
        w={
          isMobile
            ? "100vw"
            : isSidebarOpen
            ? "calc(100vw - 280px)"
            : "calc(100vw - 80px)"
        }
        maxW={
          isMobile
            ? "100vw"
            : isSidebarOpen
            ? "calc(100vw - 280px)"
            : "calc(100vw - 80px)"
        }
        overflowX="hidden"
      >
        <Box w="full" px={0}>
          <VStack spacing={0} align="stretch" w="full">
            {/* Header */}
            <Fade in={true} delay={0.2}>
              <Box
                bg="white"
                borderBottom="1px solid"
                borderColor="gray.200"
                px={6}
                py={6}
                w="full"
              >
                <HStack justify="space-between" align="center">
                  <HStack spacing={4}>
                    {/* Mobile Menu Button */}
                    {isMobile && (
                      <IconButton
                        aria-label="Toggle Sidebar"
                        icon={<Icon as={FiMenu} />}
                        variant="ghost"
                        colorScheme="gray"
                        borderRadius="lg"
                        onClick={onMobileSidebarToggle}
                        _hover={{ bg: "warm.100", color: "charcoal.500" }}
                      />
                    )}

                    {/* Desktop Sidebar Toggle */}
                    {!isMobile && (
                      <IconButton
                        aria-label="Toggle Sidebar"
                        icon={<Icon as={FiMenu} />}
                        variant="ghost"
                        colorScheme="gray"
                        borderRadius="lg"
                        onClick={onSidebarToggle}
                        _hover={{ bg: "warm.100", color: "charcoal.500" }}
                      />
                    )}

                    <VStack align="start" spacing={2}>
                      <Heading
                        size="xl"
                        color="charcoal.500"
                        fontWeight="700"
                        letterSpacing="-0.02em"
                      >
                        Client OnBoarding
                      </Heading>
                      <Text color="warm.600" fontSize="lg">
                        Manage Client onboarding process
                      </Text>
                    </VStack>
                  </HStack>

                  <Button
                    leftIcon={<Icon as={FiPlus} />}
                    colorScheme="charcoal"
                    size="lg"
                    borderRadius="lg"
                    fontWeight="600"
                    bg="charcoal.500"
                    color="warm.50"
                    _hover={{
                      bg: "charcoal.600",
                      transform: "translateY(-2px)",
                      boxShadow: "xl",
                    }}
                    onClick={onOpen}
                  >
                    Add New Employee
                  </Button>
                </HStack>
              </Box>
            </Fade>

            {/* Stats Cards */}
            <Fade in={true} delay={0.4}>
              <HStack spacing={6}>
                <Box
                  bg={cardBg}
                  p={6}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={borderColor}
                  flex={1}
                  textAlign="center"
                >
                  <Icon as={FiUser} boxSize={8} color="charcoal.500" mb={2} />
                  <Text fontSize="2xl" fontWeight="700" color="charcoal.500">
                    {onboardingData.length}
                  </Text>
                  <Text color="warm.600" fontSize="sm">
                    Total Employees
                  </Text>
                </Box>
                <Box
                  bg={cardBg}
                  p={6}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={borderColor}
                  flex={1}
                  textAlign="center"
                >
                  <Icon
                    as={FiCheckCircle}
                    boxSize={8}
                    color="green.500"
                    mb={2}
                  />
                  <Text fontSize="2xl" fontWeight="700" color="charcoal.500">
                    {
                      onboardingData.filter(
                        (item) => item.status === "completed"
                      ).length
                    }
                  </Text>
                  <Text color="warm.600" fontSize="sm">
                    Completed
                  </Text>
                </Box>
                <Box
                  bg={cardBg}
                  p={6}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={borderColor}
                  flex={1}
                  textAlign="center"
                >
                  <Icon as={FiClock} boxSize={8} color="blue.500" mb={2} />
                  <Text fontSize="2xl" fontWeight="700" color="charcoal.500">
                    {
                      onboardingData.filter(
                        (item) => item.status === "in-progress"
                      ).length
                    }
                  </Text>
                  <Text color="warm.600" fontSize="sm">
                    In Progress
                  </Text>
                </Box>
                <Box
                  bg={cardBg}
                  p={6}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={borderColor}
                  flex={1}
                  textAlign="center"
                >
                  <Icon as={FiXCircle} boxSize={8} color="orange.500" mb={2} />
                  <Text fontSize="2xl" fontWeight="700" color="charcoal.500">
                    {
                      onboardingData.filter((item) => item.status === "pending")
                        .length
                    }
                  </Text>
                  <Text color="warm.600" fontSize="sm">
                    Pending
                  </Text>
                </Box>
              </HStack>
            </Fade>

            {/* Google Sheets-like Interface */}
            <SlideFade in={true} delay={0.6}>
              <Box
                bg="white"
                borderRadius="lg"
                border="1px solid"
                borderColor="gray.200"
                overflow="hidden"
                boxShadow="sm"
              >
                {/* Toolbar */}
                <Box
                  bg="gray.50"
                  p={3}
                  borderBottom="1px solid"
                  borderColor="gray.200"
                >
                  <HStack spacing={4} justify="space-between">
                    <HStack spacing={2}>
                      <Button
                        size="sm"
                        leftIcon={<Icon as={FiPlus} />}
                        colorScheme="blue"
                        variant="solid"
                        onClick={onOpen}
                      >
                        Add Row
                      </Button>
                      <Button
                        size="sm"
                        leftIcon={<Icon as={FiColumns} />}
                        colorScheme="green"
                        variant="solid"
                        onClick={() => setIsAddColumnOpen(true)}
                      >
                        Add Column
                      </Button>
                      {selectedRows.length > 0 && (
                        <Button
                          size="sm"
                          leftIcon={<Icon as={FiGrid} />}
                          colorScheme="purple"
                          variant="solid"
                          onClick={() => {
                            if (selectedRows.length === 1) {
                              const selectedRow = onboardingData.find(
                                (row) => row._id === selectedRows[0]
                              );
                              // Show modal management instead of opening directly
                              setSelectedRowData(selectedRow);
                              setIsCreateModalOpen(true);
                            } else {
                              toast({
                                title: "Select Single Row",
                                description:
                                  "Please select only one row to manage modals",
                                status: "warning",
                                duration: 2000,
                                isClosable: true,
                              });
                            }
                          }}
                        >
                          Manage Row Modals
                        </Button>
                      )}
                      <Button
                        size="sm"
                        leftIcon={<Icon as={FiSave} />}
                        variant="outline"
                        onClick={() => {
                          toast({
                            title: "Saved!",
                            description: "Changes have been saved",
                            status: "success",
                            duration: 2000,
                            isClosable: true,
                          });
                        }}
                      >
                        Save
                      </Button>
                      <Button
                        size="sm"
                        leftIcon={<Icon as={FiRefreshCw} />}
                        variant="outline"
                        onClick={fetchOnboardingData}
                      >
                        Refresh
                      </Button>
                    </HStack>

                    <HStack spacing={2}>
                      <InputGroup size="sm" maxW="200px">
                        <Input
                          placeholder="Search..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          bg="white"
                        />
                        <InputRightElement>
                          <Icon as={FiSearch} color="gray.400" />
                        </InputRightElement>
                      </InputGroup>
                      <Button
                        size="sm"
                        leftIcon={<Icon as={FiFilter} />}
                        variant="outline"
                      >
                        Filter
                      </Button>
                    </HStack>
                  </HStack>
                </Box>

                {/* Spreadsheet Table */}
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <TableContainer
                    maxH="calc(100vh - 300px)"
                    overflowY="auto"
                    overflowX="auto"
                    w="full"
                    maxW="100%"
                  >
                    <Table size="sm" variant="simple" w="full" minW="800px">
                      <Thead
                        bg="gray.100"
                        position="sticky"
                        top={0}
                        zIndex={10}
                      >
                        <Tr>
                          <Th
                            w="60px"
                            p={2}
                            bg="gray.100"
                            borderRight="1px solid"
                            borderColor="gray.300"
                          >
                            <HStack spacing={1}>
                              <Icon as={FiMenu} boxSize={3} color="gray.400" />
                              <input
                                type="checkbox"
                                checked={
                                  selectedRows.length === filteredData.length &&
                                  filteredData.length > 0
                                }
                                onChange={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                  handleSelectAll();
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                }}
                                onMouseDown={(e) => e.stopPropagation()}
                                style={{ margin: 0 }}
                              />
                            </HStack>
                          </Th>
                          <SortableContext
                            items={columnOrder.map((key) => `column-${key}`)}
                            strategy={horizontalListSortingStrategy}
                          >
                            {columnOrder.map((columnKey) => (
                              <SortableColumnHeader
                                key={columnKey}
                                columnKey={columnKey}
                              >
                                <HStack spacing={2} justify="space-between">
                                  <HStack spacing={2}>
                                    <Icon
                                      as={FiMenu}
                                      boxSize={3}
                                      color="gray.500"
                                      cursor="grab"
                                      _active={{ cursor: "grabbing" }}
                                    />
                                    <Text fontSize="sm" fontWeight="600">
                                      {columnKey === "name" && "Name"}
                                      {columnKey === "email" && "Email"}
                                      {columnKey === "department" &&
                                        "Department"}
                                      {columnKey === "position" && "Position"}
                                      {columnKey === "startDate" &&
                                        "Start Date"}
                                      {columnKey === "status" && "Status"}
                                    </Text>
                                  </HStack>
                                  <HStack spacing={1}>
                                    <Icon
                                      as={
                                        sortConfig.key === columnKey
                                          ? sortConfig.direction === "asc"
                                            ? FiArrowUp
                                            : FiArrowDown
                                          : FiArrowUp
                                      }
                                      boxSize={3}
                                      color={
                                        sortConfig.key === columnKey
                                          ? "blue.500"
                                          : "gray.400"
                                      }
                                      cursor="pointer"
                                      onClick={() => handleSort(columnKey)}
                                    />
                                  </HStack>
                                </HStack>
                              </SortableColumnHeader>
                            ))}
                          </SortableContext>
                          {/* Dynamic Columns */}
                          {dynamicColumns.map((column) => (
                            <Th
                              key={column.id}
                              color="gray.700"
                              fontWeight="600"
                              fontSize="xs"
                              textTransform="uppercase"
                              letterSpacing="wider"
                              p={2}
                              borderRight="1px solid"
                              borderColor="gray.300"
                              cursor="pointer"
                              _hover={{ bg: "gray.200" }}
                              onClick={() => handleSort(column.id)}
                              position="relative"
                            >
                              <HStack spacing={1} justify="space-between">
                                <HStack spacing={1}>
                                  <Text>{column.name}</Text>
                                  {sortConfig.key === column.id && (
                                    <Icon
                                      as={
                                        sortConfig.direction === "asc"
                                          ? FiArrowUp
                                          : FiArrowDown
                                      }
                                      boxSize={3}
                                    />
                                  )}
                                </HStack>
                                <Menu>
                                  <MenuButton
                                    as={IconButton}
                                    icon={<Icon as={FiMoreVertical} />}
                                    variant="ghost"
                                    size="xs"
                                    color="gray.500"
                                    _hover={{
                                      bg: "gray.100",
                                      color: "gray.700",
                                    }}
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                  <MenuList>
                                    <MenuItem
                                      icon={<Icon as={FiTrash2} />}
                                      color="red.500"
                                      onClick={() =>
                                        handleDeleteColumn(column.id)
                                      }
                                    >
                                      Delete Column
                                    </MenuItem>
                                  </MenuList>
                                </Menu>
                              </HStack>
                            </Th>
                          ))}
                          {/* Modal Columns */}
                          {modalColumns.map((modalColumn) => (
                            <Th
                              key={modalColumn.id}
                              color="blue.700"
                              fontWeight="600"
                              fontSize="xs"
                              textTransform="uppercase"
                              letterSpacing="wider"
                              p={2}
                              borderRight="1px solid"
                              borderColor="gray.300"
                              cursor="pointer"
                              _hover={{ bg: "blue.50" }}
                              position="relative"
                            >
                              <HStack spacing={1} justify="space-between">
                                <HStack spacing={1}>
                                  <Icon
                                    as={FiGrid}
                                    boxSize={3}
                                    color="blue.500"
                                  />
                                  <Text>{modalColumn.name}</Text>
                                </HStack>
                                <Menu>
                                  <MenuButton
                                    as={IconButton}
                                    icon={<Icon as={FiMoreVertical} />}
                                    size="xs"
                                    variant="ghost"
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                  <MenuList>
                                    <MenuItem
                                      icon={<Icon as={FiEye} />}
                                      onClick={() =>
                                        handleOpenModal(
                                          modalColumn.rowId,
                                          modalColumn.id
                                        )
                                      }
                                    >
                                      Open Modal
                                    </MenuItem>
                                    <MenuItem
                                      icon={<Icon as={FiTrash2} />}
                                      onClick={() =>
                                        handleDeleteModal(
                                          modalColumn.rowId,
                                          modalColumn.id
                                        )
                                      }
                                    >
                                      Delete Modal
                                    </MenuItem>
                                  </MenuList>
                                </Menu>
                              </HStack>
                            </Th>
                          ))}
                          <Th
                            color="gray.700"
                            fontWeight="600"
                            fontSize="xs"
                            textTransform="uppercase"
                            letterSpacing="wider"
                            p={2}
                            w="60px"
                          >
                            Actions
                          </Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        <SortableContext
                          items={filteredData.map((item) => `row-${item._id}`)}
                          strategy={verticalListSortingStrategy}
                        >
                          {filteredData.map((item, index) => (
                            <SortableRow key={item._id} item={item}>
                              {/* Render cells in column order */}
                              {columnOrder.map((columnKey) => (
                                <Td
                                  key={columnKey}
                                  p={2}
                                  borderRight="1px solid"
                                  borderColor="gray.300"
                                  bg={
                                    selectedRows.includes(item._id)
                                      ? "blue.50"
                                      : "white"
                                  }
                                  cursor="pointer"
                                  _hover={{ bg: "yellow.100" }}
                                  onClick={() =>
                                    setEditingCell(`${item._id}-${columnKey}`)
                                  }
                                >
                                  {editingCell ===
                                  `${item._id}-${columnKey}` ? (
                                    columnKey === "department" ||
                                    columnKey === "status" ? (
                                      <Select
                                        size="sm"
                                        defaultValue={item[columnKey]}
                                        onChange={(e) =>
                                          handleCellEdit(
                                            item._id,
                                            columnKey,
                                            e.target.value
                                          )
                                        }
                                        autoFocus
                                      >
                                        {columnKey === "department" ? (
                                          <>
                                            <option value="Engineering">
                                              Engineering
                                            </option>
                                            <option value="Marketing">
                                              Marketing
                                            </option>
                                            <option value="Sales">Sales</option>
                                            <option value="HR">HR</option>
                                            <option value="Finance">
                                              Finance
                                            </option>
                                            <option value="Operations">
                                              Operations
                                            </option>
                                          </>
                                        ) : (
                                          <>
                                            <option value="pending">
                                              Pending
                                            </option>
                                            <option value="in-progress">
                                              In Progress
                                            </option>
                                            <option value="completed">
                                              Completed
                                            </option>
                                          </>
                                        )}
                                      </Select>
                                    ) : columnKey === "startDate" ? (
                                      <Input
                                        size="sm"
                                        type="date"
                                        defaultValue={
                                          item[columnKey]?.split("T")[0]
                                        }
                                        onBlur={(e) =>
                                          handleCellEdit(
                                            item._id,
                                            columnKey,
                                            e.target.value
                                          )
                                        }
                                        onKeyPress={(e) => {
                                          if (e.key === "Enter") {
                                            handleCellEdit(
                                              item._id,
                                              columnKey,
                                              e.target.value
                                            );
                                          }
                                        }}
                                        autoFocus
                                      />
                                    ) : (
                                      <Input
                                        size="sm"
                                        defaultValue={item[columnKey]}
                                        onBlur={(e) =>
                                          handleCellEdit(
                                            item._id,
                                            columnKey,
                                            e.target.value
                                          )
                                        }
                                        onKeyPress={(e) => {
                                          if (e.key === "Enter") {
                                            handleCellEdit(
                                              item._id,
                                              columnKey,
                                              e.target.value
                                            );
                                          }
                                        }}
                                        autoFocus
                                      />
                                    )
                                  ) : columnKey === "status" ? (
                                    <Badge
                                      colorScheme={getStatusColor(
                                        item[columnKey]
                                      )}
                                      size="sm"
                                      borderRadius="md"
                                    >
                                      <HStack spacing={1}>
                                        <Icon
                                          as={getStatusIcon(item[columnKey])}
                                          boxSize={2}
                                        />
                                        <Text
                                          fontSize="xs"
                                          textTransform="capitalize"
                                        >
                                          {item[columnKey]?.replace("-", " ")}
                                        </Text>
                                      </HStack>
                                    </Badge>
                                  ) : columnKey === "startDate" ? (
                                    <Text fontSize="sm">
                                      {item[columnKey]
                                        ? new Date(
                                            item[columnKey]
                                          ).toLocaleDateString()
                                        : ""}
                                    </Text>
                                  ) : (
                                    <Text
                                      fontSize="sm"
                                      fontWeight={
                                        columnKey === "name" ? "500" : "normal"
                                      }
                                    >
                                      {item[columnKey] || ""}
                                    </Text>
                                  )}
                                </Td>
                              ))}
                              {/* Dynamic Column Cells */}
                              {dynamicColumns.map((column) => (
                                <Td
                                  key={column.id}
                                  p={2}
                                  borderRight="1px solid"
                                  borderColor="gray.300"
                                  bg={
                                    selectedRows.includes(item._id)
                                      ? "blue.50"
                                      : "white"
                                  }
                                  cursor="pointer"
                                  _hover={{ bg: "yellow.100" }}
                                  onClick={() =>
                                    setEditingCell(`${item._id}-${column.id}`)
                                  }
                                >
                                  {editingCell ===
                                  `${item._id}-${column.id}` ? (
                                    column.type === "select" ? (
                                      <Select
                                        size="sm"
                                        defaultValue={
                                          item[column.id] || column.defaultValue
                                        }
                                        onChange={(e) =>
                                          handleCellEdit(
                                            item._id,
                                            column.id,
                                            e.target.value
                                          )
                                        }
                                        autoFocus
                                      >
                                        <option value="">Select...</option>
                                        <option value="Yes">Yes</option>
                                        <option value="No">No</option>
                                        <option value="Maybe">Maybe</option>
                                      </Select>
                                    ) : column.type === "date" ? (
                                      <Input
                                        size="sm"
                                        type="date"
                                        defaultValue={
                                          item[column.id] || column.defaultValue
                                        }
                                        onBlur={(e) =>
                                          handleCellEdit(
                                            item._id,
                                            column.id,
                                            e.target.value
                                          )
                                        }
                                        onKeyPress={(e) => {
                                          if (e.key === "Enter") {
                                            handleCellEdit(
                                              item._id,
                                              column.id,
                                              e.target.value
                                            );
                                          }
                                        }}
                                        autoFocus
                                      />
                                    ) : (
                                      <Input
                                        size="sm"
                                        defaultValue={
                                          item[column.id] || column.defaultValue
                                        }
                                        onBlur={(e) =>
                                          handleCellEdit(
                                            item._id,
                                            column.id,
                                            e.target.value
                                          )
                                        }
                                        onKeyPress={(e) => {
                                          if (e.key === "Enter") {
                                            handleCellEdit(
                                              item._id,
                                              column.id,
                                              e.target.value
                                            );
                                          }
                                        }}
                                        autoFocus
                                      />
                                    )
                                  ) : (
                                    <Text fontSize="sm">
                                      {item[column.id] ||
                                        column.defaultValue ||
                                        ""}
                                    </Text>
                                  )}
                                </Td>
                              ))}
                              {/* Modal Column Cells */}
                              {modalColumns.map((modalColumn) => (
                                <Td
                                  key={modalColumn.id}
                                  p={2}
                                  borderRight="1px solid"
                                  borderColor="gray.300"
                                  bg={
                                    selectedRows.includes(item._id)
                                      ? "blue.50"
                                      : "white"
                                  }
                                  cursor="pointer"
                                  _hover={{ bg: "blue.50" }}
                                  onClick={() =>
                                    handleOpenModal(
                                      modalColumn.rowId,
                                      modalColumn.id
                                    )
                                  }
                                >
                                  <HStack spacing={2} justify="center">
                                    <Icon
                                      as={FiGrid}
                                      boxSize={3}
                                      color="blue.500"
                                    />
                                    <Text
                                      fontSize="sm"
                                      color={
                                        item[modalColumn.id] === "Has Data"
                                          ? "blue.600"
                                          : "gray.500"
                                      }
                                      fontWeight={
                                        item[modalColumn.id] === "Has Data"
                                          ? "500"
                                          : "normal"
                                      }
                                    >
                                      {item[modalColumn.id] || "No Data"}
                                    </Text>
                                  </HStack>
                                </Td>
                              ))}
                              <Td
                                p={2}
                                bg={
                                  selectedRows.includes(item._id)
                                    ? "blue.50"
                                    : "white"
                                }
                              >
                                <Menu>
                                  <MenuButton
                                    as={IconButton}
                                    icon={<Icon as={FiMoreVertical} />}
                                    variant="ghost"
                                    size="sm"
                                    color="gray.500"
                                    _hover={{
                                      bg: "gray.100",
                                      color: "gray.700",
                                    }}
                                  />
                                  <MenuList>
                                    <MenuItem
                                      icon={<Icon as={FiEdit} />}
                                      onClick={() => handleEdit(item)}
                                    >
                                      Edit Row
                                    </MenuItem>
                                    <MenuItem
                                      icon={<Icon as={FiTrash2} />}
                                      color="red.500"
                                      onClick={() => handleDelete(item._id)}
                                    >
                                      Delete Row
                                    </MenuItem>
                                  </MenuList>
                                </Menu>
                              </Td>
                            </SortableRow>
                          ))}
                        </SortableContext>
                      </Tbody>
                    </Table>
                  </TableContainer>
                </DndContext>
              </Box>
            </SlideFade>
          </VStack>
        </Box>
      </Box>

      {/* Add/Edit Modal */}
      <Modal isOpen={isOpen} onClose={handleClose} size="xl">
        <ModalOverlay />
        <ModalContent bg={cardBg}>
          <ModalHeader color="charcoal.500">
            {editingItem ? "Edit Employee" : "Add New Employee"}
          </ModalHeader>
          <ModalCloseButton />
          <form onSubmit={handleSubmit}>
            <ModalBody>
              <VStack spacing={4}>
                <HStack spacing={4} w="full">
                  <FormControl isRequired>
                    <FormLabel color="warm.600">Full Name</FormLabel>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Enter full name"
                      borderColor="warm.200"
                      bg="warm.50"
                      _focus={{ borderColor: "charcoal.500" }}
                    />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel color="warm.600">Email</FormLabel>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="Enter email address"
                      borderColor="warm.200"
                      bg="warm.50"
                      _focus={{ borderColor: "charcoal.500" }}
                    />
                  </FormControl>
                </HStack>

                <HStack spacing={4} w="full">
                  <FormControl isRequired>
                    <FormLabel color="warm.600">Phone</FormLabel>
                    <Input
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="Enter phone number"
                      borderColor="warm.200"
                      bg="warm.50"
                      _focus={{ borderColor: "charcoal.500" }}
                    />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel color="warm.600">Department</FormLabel>
                    <Select
                      value={formData.department}
                      onChange={(e) =>
                        setFormData({ ...formData, department: e.target.value })
                      }
                      borderColor="warm.200"
                      bg="warm.50"
                      _focus={{ borderColor: "charcoal.500" }}
                    >
                      <option value="">Select Department</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sales">Sales</option>
                      <option value="HR">Human Resources</option>
                      <option value="Finance">Finance</option>
                      <option value="Operations">Operations</option>
                    </Select>
                  </FormControl>
                </HStack>

                <HStack spacing={4} w="full">
                  <FormControl isRequired>
                    <FormLabel color="warm.600">Position</FormLabel>
                    <Input
                      value={formData.position}
                      onChange={(e) =>
                        setFormData({ ...formData, position: e.target.value })
                      }
                      placeholder="Enter job position"
                      borderColor="warm.200"
                      bg="warm.50"
                      _focus={{ borderColor: "charcoal.500" }}
                    />
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel color="warm.600">Start Date</FormLabel>
                    <Input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) =>
                        setFormData({ ...formData, startDate: e.target.value })
                      }
                      borderColor="warm.200"
                      bg="warm.50"
                      _focus={{ borderColor: "charcoal.500" }}
                    />
                  </FormControl>
                </HStack>

                <FormControl>
                  <FormLabel color="warm.600">Status</FormLabel>
                  <Select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    borderColor="warm.200"
                    bg="warm.50"
                    _focus={{ borderColor: "charcoal.500" }}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </Select>
                </FormControl>

                <FormControl>
                  <FormLabel color="warm.600">Notes</FormLabel>
                  <Textarea
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    placeholder="Additional notes..."
                    borderColor="warm.200"
                    bg="warm.50"
                    _focus={{ borderColor: "charcoal.500" }}
                    rows={3}
                  />
                </FormControl>
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button
                variant="outline"
                mr={3}
                onClick={handleClose}
                borderColor="warm.200"
                color="charcoal.500"
                _hover={{ bg: "warm.100" }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                bg="charcoal.500"
                color="warm.50"
                _hover={{ bg: "charcoal.600" }}
              >
                {editingItem ? "Update" : "Create"}
              </Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>

      {/* Add Column Modal */}
      <Modal
        isOpen={isAddColumnOpen}
        onClose={() => setIsAddColumnOpen(false)}
        size="md"
      >
        <ModalOverlay />
        <ModalContent bg={cardBg}>
          <ModalHeader color="charcoal.500">Add New Column</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel color="warm.600">Column Name</FormLabel>
                <Input
                  value={newColumnData.name}
                  onChange={(e) =>
                    setNewColumnData({ ...newColumnData, name: e.target.value })
                  }
                  placeholder="Enter column name"
                  borderColor="warm.200"
                  bg="warm.50"
                  _focus={{ borderColor: "charcoal.500" }}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel color="warm.600">Column Type</FormLabel>
                <Select
                  value={newColumnData.type}
                  onChange={(e) =>
                    setNewColumnData({ ...newColumnData, type: e.target.value })
                  }
                  borderColor="warm.200"
                  bg="warm.50"
                  _focus={{ borderColor: "charcoal.500" }}
                >
                  <option value="text">Text</option>
                  <option value="number">Number</option>
                  <option value="date">Date</option>
                  <option value="select">Select (Yes/No/Maybe)</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel color="warm.600">Default Value</FormLabel>
                <Input
                  value={newColumnData.defaultValue}
                  onChange={(e) =>
                    setNewColumnData({
                      ...newColumnData,
                      defaultValue: e.target.value,
                    })
                  }
                  placeholder="Enter default value (optional)"
                  borderColor="warm.200"
                  bg="warm.50"
                  _focus={{ borderColor: "charcoal.500" }}
                />
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button
              variant="outline"
              mr={3}
              onClick={() => setIsAddColumnOpen(false)}
              borderColor="warm.200"
              color="charcoal.500"
              _hover={{ bg: "warm.100" }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddColumn}
              bg="green.500"
              color="white"
              _hover={{ bg: "green.600" }}
              leftIcon={<Icon as={FiColumns} />}
            >
              Add Column
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Modal Management Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        size="4xl"
      >
        <ModalOverlay />
        <ModalContent bg={cardBg} maxH="90vh">
          <ModalHeader color="charcoal.500">
            <HStack spacing={3}>
              <Icon as={FiGrid} boxSize={5} color="charcoal.500" />
              <VStack align="start" spacing={0}>
                <Text fontWeight="700" fontSize="lg" color="charcoal.500">
                  Manage Row Modals
                </Text>
                <Text fontSize="sm" color="warm.600">
                  {selectedRowData?.name} - Create and manage multiple modals
                </Text>
              </VStack>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody overflowY="auto" p={6}>
            <VStack spacing={6} align="stretch">
              {/* Create New Modal Section */}
              <Box
                p={4}
                bg="warm.50"
                borderRadius="lg"
                border="1px solid"
                borderColor="warm.200"
              >
                <VStack spacing={4} align="stretch">
                  <Text fontWeight="600" color="charcoal.500">
                    Create New Modal
                  </Text>
                  <HStack spacing={3}>
                    <FormControl>
                      <FormLabel color="charcoal.500" fontSize="sm">
                        Modal Name
                      </FormLabel>
                      <Input
                        value={newModalData.name}
                        onChange={(e) =>
                          setNewModalData({
                            ...newModalData,
                            name: e.target.value,
                          })
                        }
                        placeholder="Enter modal name"
                        borderColor="warm.200"
                        _focus={{ borderColor: "charcoal.500" }}
                        size="sm"
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color="charcoal.500" fontSize="sm">
                        Description
                      </FormLabel>
                      <Input
                        value={newModalData.description}
                        onChange={(e) =>
                          setNewModalData({
                            ...newModalData,
                            description: e.target.value,
                          })
                        }
                        placeholder="Enter description"
                        borderColor="warm.200"
                        _focus={{ borderColor: "charcoal.500" }}
                        size="sm"
                      />
                    </FormControl>
                    <Button
                      size="sm"
                      colorScheme="green"
                      onClick={() => handleCreateNewModal(selectedRowData._id)}
                      leftIcon={<Icon as={FiPlus} />}
                      isDisabled={!newModalData.name.trim()}
                    >
                      Create Modal
                    </Button>
                  </HStack>
                </VStack>
              </Box>

              {/* Existing Modals List */}
              <Box>
                <Text fontWeight="600" color="charcoal.500" mb={4}>
                  Existing Modals (
                  {rowModals[selectedRowData?._id]?.length || 0})
                </Text>
                {rowModals[selectedRowData?._id]?.length > 0 ? (
                  <VStack spacing={3} align="stretch">
                    {rowModals[selectedRowData._id].map((modal) => (
                      <Box
                        key={modal.id}
                        p={4}
                        bg="white"
                        borderRadius="lg"
                        border="1px solid"
                        borderColor="gray.200"
                        _hover={{ borderColor: "charcoal.300", shadow: "sm" }}
                      >
                        <HStack justify="space-between" align="center">
                          <VStack align="start" spacing={1}>
                            <Text fontWeight="600" color="charcoal.500">
                              {modal.name}
                            </Text>
                            <Text fontSize="sm" color="warm.600">
                              {modal.description || "No description"}
                            </Text>
                            <Text fontSize="xs" color="gray.500">
                              Created:{" "}
                              {new Date(modal.createdAt).toLocaleDateString()}
                            </Text>
                          </VStack>
                          <HStack spacing={2}>
                            <Button
                              size="sm"
                              colorScheme="blue"
                              variant="outline"
                              onClick={() =>
                                handleOpenModal(selectedRowData._id, modal.id)
                              }
                              leftIcon={<Icon as={FiEye} />}
                            >
                              Open
                            </Button>
                            <Button
                              size="sm"
                              colorScheme="red"
                              variant="outline"
                              onClick={() =>
                                handleDeleteModal(selectedRowData._id, modal.id)
                              }
                              leftIcon={<Icon as={FiTrash2} />}
                            >
                              Delete
                            </Button>
                          </HStack>
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
                ) : (
                  <Box p={8} textAlign="center" bg="gray.50" borderRadius="lg">
                    <Icon as={FiGrid} boxSize={8} color="gray.400" mb={3} />
                    <Text color="gray.500">No modals created yet</Text>
                    <Text fontSize="sm" color="gray.400">
                      Create your first modal using the form above
                    </Text>
                  </Box>
                )}
              </Box>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="outline"
              onClick={() => setIsCreateModalOpen(false)}
              borderColor="warm.200"
              color="charcoal.500"
              _hover={{ bg: "warm.100" }}
            >
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Row Details Modal */}
      <Modal isOpen={isRowModalOpen} onClose={onRowModalClose} size="6xl">
        <ModalOverlay />
        <ModalContent bg={cardBg} maxH="90vh">
          <ModalHeader color="charcoal.500">
            <HStack spacing={3}>
              <Icon as={FiUser} boxSize={5} color="charcoal.500" />
              <VStack align="start" spacing={0}>
                <Text fontWeight="700" fontSize="lg" color="charcoal.500">
                  {getCurrentModal()?.name || "Row Details"}
                </Text>
                <Text fontSize="sm" color="warm.600">
                  {selectedRowData?.name} -{" "}
                  {getCurrentModal()?.description || "Dynamic Table Management"}
                </Text>
              </VStack>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody overflowY="auto" p={0}>
            <Box p={6}>
              {/* Modal Toolbar */}
              <HStack spacing={3} mb={6}>
                <Button
                  size="sm"
                  leftIcon={<Icon as={FiPlus} />}
                  colorScheme="blue"
                  variant="solid"
                  onClick={() => {
                    const currentModal = getCurrentModal();
                    if (!currentModal) return;

                    const newRow = {
                      id: Date.now(),
                      field1: `New Item ${currentModal.data.length + 1}`,
                      field2: "Active",
                      field3: "High",
                    };
                    // Add default values for dynamic columns
                    currentModal.dynamicColumns.forEach((col) => {
                      newRow[col.id] = col.defaultValue;
                    });

                    updateCurrentModal({
                      data: [...currentModal.data, newRow],
                    });
                  }}
                >
                  Add Row
                </Button>
                <Button
                  size="sm"
                  leftIcon={<Icon as={FiColumns} />}
                  colorScheme="green"
                  variant="solid"
                  onClick={() => setIsModalAddColumnOpen(true)}
                >
                  Add Column
                </Button>
              </HStack>

              {/* Modal Table */}
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleModalDragEnd}
              >
                <TableContainer
                  maxH="400px"
                  overflowY="auto"
                  overflowX="auto"
                  w="full"
                  maxW="100%"
                >
                  <Table size="sm" variant="simple" w="full" minW="600px">
                    <Thead bg="gray.100" position="sticky" top={0} zIndex={10}>
                      <Tr>
                        <Th
                          w="60px"
                          p={2}
                          bg="gray.100"
                          borderRight="1px solid"
                          borderColor="gray.300"
                        >
                          <HStack spacing={1}>
                            <Icon as={FiMenu} boxSize={3} color="gray.400" />
                            <input
                              type="checkbox"
                              checked={
                                modalSelectedRows.length ===
                                  modalTableData.length &&
                                modalTableData.length > 0
                              }
                              onChange={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                handleModalSelectAll();
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                              }}
                              onMouseDown={(e) => e.stopPropagation()}
                              style={{ margin: 0 }}
                            />
                          </HStack>
                        </Th>
                        <SortableContext
                          items={
                            getCurrentModal()?.columnOrder?.map(
                              (key) => `modal-column-${key}`
                            ) || []
                          }
                          strategy={horizontalListSortingStrategy}
                        >
                          {getCurrentModal()?.columnOrder?.map((columnKey) => (
                            <ModalSortableColumnHeader
                              key={columnKey}
                              columnKey={columnKey}
                            >
                              <Text fontSize="sm" fontWeight="600">
                                {columnKey === "field1" && "Item Name"}
                                {columnKey === "field2" && "Status"}
                                {columnKey === "field3" && "Priority"}
                              </Text>
                            </ModalSortableColumnHeader>
                          ))}
                        </SortableContext>
                        {/* Dynamic Columns */}
                        {getCurrentModal()?.dynamicColumns?.map((column) => (
                          <Th
                            key={column.id}
                            color="gray.700"
                            fontWeight="600"
                            fontSize="xs"
                            textTransform="uppercase"
                            letterSpacing="wider"
                            p={2}
                            borderRight="1px solid"
                            borderColor="gray.300"
                            bg="gray.100"
                          >
                            <HStack spacing={2} justify="space-between">
                              <Text fontSize="sm" fontWeight="600">
                                {column.name}
                              </Text>
                              <IconButton
                                size="xs"
                                icon={<Icon as={FiTrash2} />}
                                colorScheme="red"
                                variant="ghost"
                                onClick={() =>
                                  handleModalDeleteColumn(column.id)
                                }
                                aria-label="Delete column"
                              />
                            </HStack>
                          </Th>
                        ))}
                      </Tr>
                    </Thead>
                    <Tbody>
                      <SortableContext
                        items={
                          getCurrentModal()?.data?.map(
                            (item) => `modal-row-${item.id}`
                          ) || []
                        }
                        strategy={verticalListSortingStrategy}
                      >
                        {getCurrentModal()?.data?.map((item) => (
                          <ModalSortableRow key={item.id} item={item}>
                            {/* Render cells in column order */}
                            {modalColumnOrder.map((columnKey) => (
                              <Td
                                key={columnKey}
                                p={2}
                                borderRight="1px solid"
                                borderColor="gray.300"
                                bg={
                                  modalSelectedRows.includes(item.id)
                                    ? "blue.50"
                                    : "white"
                                }
                                cursor="pointer"
                                _hover={{ bg: "yellow.100" }}
                                onClick={() =>
                                  setModalEditingCell(`${item.id}-${columnKey}`)
                                }
                              >
                                {modalEditingCell ===
                                `${item.id}-${columnKey}` ? (
                                  <Input
                                    size="sm"
                                    defaultValue={item[columnKey]}
                                    onBlur={(e) =>
                                      handleModalCellEdit(
                                        item.id,
                                        columnKey,
                                        e.target.value
                                      )
                                    }
                                    onKeyPress={(e) => {
                                      if (e.key === "Enter") {
                                        handleModalCellEdit(
                                          item.id,
                                          columnKey,
                                          e.target.value
                                        );
                                      }
                                    }}
                                    autoFocus
                                  />
                                ) : (
                                  <Text fontSize="sm">
                                    {item[columnKey] || ""}
                                  </Text>
                                )}
                              </Td>
                            ))}
                            {/* Dynamic Column Cells */}
                            {modalDynamicColumns.map((column) => (
                              <Td
                                key={column.id}
                                p={2}
                                borderRight="1px solid"
                                borderColor="gray.300"
                                bg={
                                  modalSelectedRows.includes(item.id)
                                    ? "blue.50"
                                    : "white"
                                }
                                cursor="pointer"
                                _hover={{ bg: "yellow.100" }}
                                onClick={() =>
                                  setModalEditingCell(`${item.id}-${column.id}`)
                                }
                              >
                                {modalEditingCell ===
                                `${item.id}-${column.id}` ? (
                                  column.type === "select" ? (
                                    <Select
                                      size="sm"
                                      defaultValue={item[column.id]}
                                      onChange={(e) =>
                                        handleModalCellEdit(
                                          item.id,
                                          column.id,
                                          e.target.value
                                        )
                                      }
                                      autoFocus
                                    >
                                      <option value="Option 1">Option 1</option>
                                      <option value="Option 2">Option 2</option>
                                      <option value="Option 3">Option 3</option>
                                    </Select>
                                  ) : (
                                    <Input
                                      size="sm"
                                      defaultValue={item[column.id]}
                                      onBlur={(e) =>
                                        handleModalCellEdit(
                                          item.id,
                                          column.id,
                                          e.target.value
                                        )
                                      }
                                      onKeyPress={(e) => {
                                        if (e.key === "Enter") {
                                          handleModalCellEdit(
                                            item.id,
                                            column.id,
                                            e.target.value
                                          );
                                        }
                                      }}
                                      autoFocus
                                    />
                                  )
                                ) : (
                                  <Text fontSize="sm">
                                    {item[column.id] || ""}
                                  </Text>
                                )}
                              </Td>
                            ))}
                          </ModalSortableRow>
                        ))}
                      </SortableContext>
                    </Tbody>
                  </Table>
                </TableContainer>
              </DndContext>
            </Box>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="outline"
              mr={3}
              onClick={onRowModalClose}
              borderColor="warm.200"
              color="charcoal.500"
              _hover={{ bg: "warm.100" }}
            >
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Modal Add Column Modal */}
      <Modal
        isOpen={isModalAddColumnOpen}
        onClose={() => setIsModalAddColumnOpen(false)}
        size="md"
      >
        <ModalOverlay />
        <ModalContent bg={cardBg}>
          <ModalHeader color="charcoal.500">
            Add New Column to Row Details
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel color="charcoal.500">Column Name</FormLabel>
                <Input
                  value={modalNewColumnData.name}
                  onChange={(e) =>
                    setModalNewColumnData({
                      ...modalNewColumnData,
                      name: e.target.value,
                    })
                  }
                  placeholder="Enter column name"
                  borderColor="warm.200"
                  _focus={{ borderColor: "charcoal.500" }}
                />
              </FormControl>
              <FormControl>
                <FormLabel color="charcoal.500">Column Type</FormLabel>
                <Select
                  value={modalNewColumnData.type}
                  onChange={(e) =>
                    setModalNewColumnData({
                      ...modalNewColumnData,
                      type: e.target.value,
                    })
                  }
                  borderColor="warm.200"
                  _focus={{ borderColor: "charcoal.500" }}
                >
                  <option value="text">Text</option>
                  <option value="number">Number</option>
                  <option value="date">Date</option>
                  <option value="select">Select</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel color="charcoal.500">Default Value</FormLabel>
                <Input
                  value={modalNewColumnData.defaultValue}
                  onChange={(e) =>
                    setModalNewColumnData({
                      ...modalNewColumnData,
                      defaultValue: e.target.value,
                    })
                  }
                  placeholder="Enter default value"
                  borderColor="warm.200"
                  _focus={{ borderColor: "charcoal.500" }}
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="outline"
              mr={3}
              onClick={() => setIsModalAddColumnOpen(false)}
              borderColor="warm.200"
              color="charcoal.500"
              _hover={{ bg: "warm.100" }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleModalAddColumn}
              bg="green.500"
              color="white"
              _hover={{ bg: "green.600" }}
              leftIcon={<Icon as={FiColumns} />}
            >
              Add Column
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
