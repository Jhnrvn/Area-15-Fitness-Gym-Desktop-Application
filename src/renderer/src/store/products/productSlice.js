const productSlice = (set, get) => {
  /**
   * Stores the list of products
   *
   * @type {{
   * productsList: {data: Object};
   * setProductsList: (data: any) => void;
   * clearProductsList: () => void;
   * }}
   */
  const gymProducts = {
    productsList: null,
    setProductsList: (data) => {
      set(() => ({
        productsList: data,
      }));
    },
    clearProductsList: () => {
      set(() => ({
        productsList: null,
      }));
    },
  };

  /**
   * Stores the gym product data to be added
   *
   * @type {{
   * product: any;
   * setProduct: (e: any) => void;
   * setProductImage: (image: string) => void;
   * clearProduct: () => void;
   * }}
   */
  const addNewProduct = {
    product: null,
    setProduct: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        product: {
          ...state.product,
          [name]: value,
        },
      }));
    },
    setProductImage: (image) => {
      set((state) => ({
        product: {
          ...state.product,
          image_file: image,
        },
      }));
    },
    clearProduct: () => {
      set(() => ({
        product: null,
      }));
    },
  };

  /**
   * Stores the gym product details for editing and restocking of products
   *
   * @type {{
   * productDetails: any;
   * setProductDetails: (data: any) => void;
   * closeProductDetails: () => void;
   * }}
   */
  const ViewProductDetails = {
    productDetails: null,
    setProductDetails: (data) => {
      set((state) => ({
        productDetails: {
          ...state.productDetails,
          ...data,
        },
      }));
      get().getProduct_id();
      get().getCurrentStocks();
    },
    closeProductDetails: () => {
      set(() => ({
        productDetails: null,
      }));
      get().resetRestockQuantity();
      get().resetModifiedStocks();
      get().clearEditProductForm();
    },
  };

  /**
   * Stores the quantity of the product to be restocked
   *
   * @type {{
   * restockQuantity: number;
   * setRestockQuantity: (data: any) => void;
   * incrementRestockQuantity: () => void;
   * decrementRestockQuantity: () => void;
   * resetRestockQuantity: () => void;
   * }}
   */
  const ReStockProduct = {
    restockProduct: null,
    getProduct_id: () => {
      set((state) => ({
        restockProduct: {
          ...state.restockProduct,
          product_id: get().productDetails._id,
          quantity: 0,
        },
      }));
    },
    setRestockQuantity: (quantity) => {
      set((state) => ({
        restockProduct: {
          ...state.restockProduct,
          quantity,
        },
      }));
    },
    incrementRestockQuantity: () => {
      set((state) => ({
        restockProduct: {
          ...state.restockProduct,
          quantity: state.restockProduct.quantity + 1,
        },
      }));
    },
    decrementRestockQuantity: () => {
      set((state) => ({
        restockProduct: {
          ...state.restockProduct,
          quantity: state.restockProduct.quantity - 1,
        },
      }));
    },
    resetRestockQuantity: () => {
      set(() => ({
        restockProduct: null,
      }));
    },
  };

  const modifyStocks = {
    modifiedStocks: null,
    getCurrentStocks: () => {
      set((state) => ({
        modifiedStocks: {
          ...state.modifiedStocks,
          product_id: get().productDetails._id,
          quantity: get().productDetails.product_stocks,
        },
      }));
    },

    setModifiedStocks: (quantity) => {
      set((state) => ({
        modifiedStocks: {
          ...state.modifiedStocks,
          quantity,
        },
      }));
    },

    incrementModifiedStocks: () => {
      set((state) => ({
        modifiedStocks: {
          ...state.modifiedStocks,
          quantity: state.modifiedStocks.quantity + 1,
        },
      }));
    },

    decrementModifiedStocks: () => {
      set((state) => ({
        modifiedStocks: {
          ...state.modifiedStocks,
          quantity: state.modifiedStocks.quantity - 1,
        },
      }));
    },

    resetModifiedStocks: () => {
      set(() => ({
        modifiedStocks: null,
      }));
    },
  };

  /**
   * Stores the name and id of the members to be selected as buyers
   *
   * @type {{
   * buyerOptions: any;
   * setBuyerOptions: (data: any) => void;
   * }}
   */
  const buyerDropdownOptions = {
    buyerOptions: null,
    setBuyerOptions: (data) => {
      set(() => ({
        buyerOptions: data,
      }));
    },
  };

  /**
   * Stores the gym product data to be sold
   *
   * @type {{
   * sellProduct: any;
   * setSellProduct: (data: any) => void;
   * closeSellProduct: () => void;
   * }}
   */
  const sellGymProducts = {
    sellProduct: null,
    setSellProduct: (data) => {
      set((state) => ({
        sellProduct: {
          ...state.sellProduct,
          ...data,
        },
      }));
      get().getProductId();
    },
    buyProduct: null,
    getProductId: () => {
      set((state) => ({
        buyProduct: {
          ...state.buyProduct,
          product_id: get().sellProduct._id,
          quantity: 1,
        },
      }));
    },

    setBuyProduct: (data) => {
      const { name, value } = data.target;
      set((state) => ({
        buyProduct: {
          ...state.buyProduct,
          [name]: value,
        },
      }));
    },
    setBuyer: (options) => {
      set((state) => ({
        buyProduct: {
          ...state.buyProduct,
          ["buyer_id"]: options.value,
        },
      }));
    },
    closeSellProduct: () => {
      set(() => ({
        sellProduct: null,
        buyProduct: null,
      }));
    },
  };

  /**
   * Adjusts the quantity of the product
   *
   * @type {{
   * incrementQuantity: () => void;
   * decrementQuantity: () => void;
   * }}
   */
  const adjustProductQuantity = {
    incrementQuantity: () => {
      set((state) => ({
        buyProduct: {
          ...state.buyProduct,
          quantity: state.buyProduct.quantity + 1,
        },
      }));
    },
    decrementQuantity: () => {
      set((state) => ({
        buyProduct: {
          ...state.buyProduct,
          quantity: state.buyProduct.quantity - 1,
        },
      }));
    },
  };

  /**
   * Stores the transaction details
   *
   * @type {{
   * transactionDetails: any;
   * setTransactionDetails: (data: any) => void;
   * closeTransactionDetails: () => void;
   * }}
   */
  const confirmTransaction = {
    transactionDetails: null,
    setTransactionDetails: (data) => {
      set(() => ({
        transactionDetails: data,
      }));
    },

    closeTransactionDetails: () => {
      set(() => ({
        transactionDetails: null,
      }));
    },
  };

  const pendingOrders = {
    pendingOrdersPanel: false,
    showPendingOrdersPanel: (value) => {
      set(() => ({
        pendingOrdersPanel: value,
      }));
    },
    orders: [],
    setOrders: (data) => {
      set(() => ({
        orders: data,
      }));
    },

    viewProof: null,
    setViewProof: (data) => {
      set(() => ({
        viewProof: data,
      }));
    },
    closeViewProof: () => {
      set(() => ({
        viewProof: null,
      }));
    },
  };

  const editProduct = {
    editProductForm: null,
    showEditProductForm: (value) => {
      set(() => ({
        editProductForm: value,
      }));
    },
    setEditProductForm: (e) => {
      const { name, value } = e.target;
      set((state) => ({
        editProductForm: {
          ...state.editProductForm,
          [name]: value,
        },
      }));
    },
    setEditProductImage: (image) => {
      set((state) => ({
        editProductForm: {
          ...state.editProductForm,
          product_image: image,
        },
      }));
    },
    clearEditProductForm: () => {
      set(() => ({
        editProductForm: null,
      }));
    },
  };

  const searchProducts = {
    searchProduct: "",
    setSearchProduct: (search) => {
      set(() => ({
        searchProduct: search,
      }));
    },
  };

  const productSales = {
    productSales: [],
    setProductSales: (data) => {
      set(() => ({
        productSales: data,
      }));
    },
    productSalesDate: "",
    setProductSalesDate: (date) => {
      set(() => ({
        productSalesDate: date,
      }));
    },
  };

  /**
   * Triggers the product fetch
   *
   * @type {{
   * productFetchTrigger: boolean;
   * setProductFetchTrigger: () => void;
   * }}
   */
  const fetchTrigger = {
    productFetchTrigger: false,
    setProductFetchTrigger: () => {
      set((state) => ({
        productFetchTrigger: !state.productFetchTrigger,
      }));
    },
  };

  return {
    ...productSales,
    ...gymProducts,
    ...searchProducts,
    ...pendingOrders,
    ...addNewProduct,
    ...ViewProductDetails,
    ...ReStockProduct,
    ...modifyStocks,
    ...buyerDropdownOptions,
    ...sellGymProducts,
    ...adjustProductQuantity,
    ...confirmTransaction,
    ...editProduct,
    ...fetchTrigger,
  };
};

export default productSlice;
