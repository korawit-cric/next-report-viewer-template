import { redirect } from "@/libs/next-intl";
import { ROUTES } from "@/routes";

const HomePage = () => {
  redirect(ROUTES.DATA_MAPPING)
};

export default HomePage;
