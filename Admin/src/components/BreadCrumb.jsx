import NavWrapper from "../components/NavWrapper";
import UlWrapper from "../components/UlWrapper";
import LiWrapper from "../components/LiWrapper";
import LinkWrapper from "../components/LinkWrapper";
import { FaChevronRight } from "react-icons/fa6";
import { useLocation } from "react-router-dom";
import Text from "../components/Text";

export default function BreadCrumb() {
    const location = useLocation();
    const pathSegments = location.pathname.split("/").filter(Boolean);

    const first = pathSegments[0] || null;
    const second = pathSegments[1] || null;
    const third = pathSegments[2] || null;

    return <NavWrapper>
        <UlWrapper className="!flex-row flex-wrap">
          <LiWrapper>
            <LinkWrapper className="!flex items-center gap-3 !p-0 !bg-none hover:!bg-[var(--color-zinc-800)]">
              <Text>All Product</Text>
              <FaChevronRight />
            </LinkWrapper>
          </LiWrapper>
          <LiWrapper>
            <LinkWrapper className="!flex items-center gap-3 !p-0 !bg-none hover:!bg-[var(--color-zinc-800)]">
              <Text>Add New Product</Text>
              <FaChevronRight />
            </LinkWrapper>
          </LiWrapper>
          <LiWrapper>
            <LinkWrapper className="!flex items-center gap-3 !p-0 !bg-none hover:!bg-[var(--color-zinc-800)]">
              <Text>Update Product</Text>
            </LinkWrapper>
          </LiWrapper>
        </UlWrapper>
      </NavWrapper>;
}
