import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { SizeSelector } from "../ui/SizeSelector";
import { H1Title, SubTitle } from "../ui/CustomText";

export function ResultView({ onShowDetail }: { onShowDetail: () => void }) {
    const product = useSelector((s: RootState) => s.product.data);
    const selectedSize = useSelector((s: RootState) => s.screen.userInput.selectedSize);

    const recommendedSize = selectedSize ?? product?.availableSizes?.[3] ?? "L";

    return (
        <div className="flex flex-col h-full">
            <div className="flex flex-col items-center px-5 pt-4 gap-3">

                <H1Title>//SAIZ Recommendation</H1Title>
                <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center">
                    <span className="text-3xl font-semibold text-white">
                        {recommendedSize}
                    </span>
                </div>
                <div className="max-w-xs text-center">
                    <SubTitle>
                        We believe your expected size M will be too small.
                        We recommend going a size up.
                    </SubTitle>
                </div>
                {product?.availableSizes && (
                    <div className="w-full">
                        <p className="text-xs text-gray-500 mb-2">All sizes</p>
                        <SizeSelector value={recommendedSize} sizes={product.availableSizes} />
                    </div>
                )}

                <button
                    onClick={onShowDetail}
                    className="text-xs text-gray-400 underline cursor-pointer"
                >
                    Learn more about sizes
                </button>

            </div>

            <div className="px-5 py-5 mt-auto">
                <button
                    className="w-full py-3 bg-black text-white text-xs rounded-full font-medium cursor-pointer"
                >
                    Shop now — Size {recommendedSize}
                </button>
            </div>

        </div>
    );
}