import {
  index,
  layout,
  route,
  type RouteConfig,
} from "@react-router/dev/routes";

export default [
  // {
  //   path: "/",
  //   file: "./app/components/Layout.tsx",
  //   children: [
  //     {
  //       index: true,
  //       file:"./app/pages/HomePage.tsx"
  //     },
  //     {
  //       path:'/hotel',
  //       file: "./app/pages/HotelPage.tsx"
  //     },
  //     {
  //       path: "/mall",
  //       file: "./app/pages/MallPage.tsx"
  //     },
  //     {
  //       path: "/museum",
  //       file: "./app/pages/MuseumPage.tsx"
  //     },
  //     {
  //       path: "/office",
  //       file: "./app/pages/OfficePage.tsx"
  //     },
  //     {
  //       path: "/process",
  //       file: "./app/pages/ProcessPage.tsx"
  //     },{
  //       path: "/technology",
  //       file: "./app/pages/TechnologyPage.tsx"
  //     }
  //   ]
  // }
  // * matches all URLs, the ? makes it optional so it will match / as well
  layout("./app/components/Layout.tsx", [
  index("./app/pages/HomePage.tsx"),
  route("/hotel", "./app/pages/HotelPage.tsx"),
  route("/mall", "./app/pages/MallPage.tsx"),
  route("/museum", "./app/pages/MuseumPage.tsx"),
  route("/office", "./app/pages/OfficePage.tsx"),
  route("/process", "./app/pages/ProcessPage.tsx"),
  route("/technology", "./app/pages/TechnologyPage.tsx"),
  route("/polityka-prywatnosci", "./app/pages/PrivacyPolicyPage.tsx")
  ]),
] satisfies RouteConfig;
