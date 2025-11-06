import {
  EditProductHeader,
  EditProductBasicInfo,
  EditCategoryAndDescription,
  EditProductImage,
  EditProductActionBtns,
} from "./EditProductsComponents";

const EditProduct = () => {
  return (
    <form className="scrollbar-track-gray-100 flex h-full max-h-full w-full flex-col overflow-scroll rounded-md p-4">
      <div className="flex flex-col gap-5">
        <EditProductHeader />
        <EditProductImage />
        <EditProductBasicInfo />
        <EditCategoryAndDescription />
        <EditProductActionBtns/>
      </div>
    </form>
  );
};

export default EditProduct;
