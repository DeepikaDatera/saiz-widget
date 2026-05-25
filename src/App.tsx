import { useDispatch } from "react-redux";
import type { AppDispatch } from "./store";
import { ModelProvider } from "./context/ModelContext";
import { useWidget } from "./hooks/useWidget";
import { openModal } from "./store/slice/screenSlice";
import { WidgetModal } from "./components/ui/WidgetModal";
import { readConfig } from "./util/container/WidgetBootstrap";

const config = readConfig();

function WidgetContent() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, isActive } = useWidget();

  if (loading) {
    return (
      <p className="text-xs text-gray-400 p-2 text-center">
        Loading...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-xs text-red-400 p-2 text-center">
        Unable to load product.
      </p>
    );
  }

  if (!isActive) {
    return (
      <p className="text-xs text-gray-400 p-2 text-center">
        Size recommendation is not available for this product.
      </p>
    );
  }

  return (
    <div className="flex justify-center">
      <button
        onClick={() => dispatch(openModal())}
        className="text-lg underline font-bold cursor-pointer text-gray-600 hover:text-black "
      >
        Find my size
      </button>

      <WidgetModal brandCode={config.brandCode} />
    </div>
  );
}

export default function App() {
  return (
    <ModelProvider brandCode={config.brandCode}>
      <WidgetContent />
    </ModelProvider>
  );
}