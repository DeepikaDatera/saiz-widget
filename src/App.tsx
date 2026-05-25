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
      <p className="text-xs text-gray-400 p-2">
        Loading...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-xs text-red-400 p-2">
        Unable to load product.
      </p>
    );
  }

  if (!isActive) {
    return (
      <p className="text-xs text-gray-400 p-2">
        Size recommendation is not available for this product.
      </p>
    );
  }

  return (
    <>
      <button
        onClick={() => dispatch(openModal())}
        className="text-xs underline text-gray-600 hover:text-black transition-colors"
      >
        Find my size
      </button>

      <WidgetModal brandCode={config.brandCode} />
    </>
  );
}

export default function App() {
  return (
    <ModelProvider brandCode={config.brandCode}>
      <WidgetContent />
    </ModelProvider>
  );
}