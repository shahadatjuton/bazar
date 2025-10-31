// Libs
import { createApp } from "vue";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { createHead, VueHeadMixin } from '@unhead/vue';
import VueSocialSharing from "vue-social-sharing";
import VueTelInput from "vue-tel-input";
import VueNumberInput from "@chenfengyuan/vue-number-input";

// Styles
import "vue-tel-input/vue-tel-input.css";
import "../sass/app.scss";

// App internal files
import "./bootstrap";
import TheShop from "./components/TheShop.vue";
import Banner from "./components/inc/Banner.vue";
import DynamicLink from "./components/inc/DynamicLink.vue";
import ProductBox from "./components/product/ProductBox.vue";
import { i18n } from "./plugins/i18n";
import init from "./plugins/init";
import plugins from "./plugins/plugins";
import router from "./router/router.js";
import store from "./store/store";
import HelperClass from "./utils/helpers";
import Mixin from "./utils/mixin";

const shopSetting = window.shopSetting;

const app = createApp(TheShop);

// color override
const customDarkTheme = {
    colors: {
        primary: shopSetting.primaryColor,
    },
};

const shopSelectedLanguage = localStorage.getItem("shopSelectedLanguage");
const vuetify = createVuetify({
    components,
    directives,
    theme: {
        defaultTheme: "customDarkTheme",
        themes: {
            customDarkTheme,
        },
    },
    locale: {
        locale:  shopSelectedLanguage ?? "en",
        fallback:  shopSelectedLanguage ?? "en",
      },
});

const globalOptions = {
    mode: "auto",
};

app.component("dynamic-link", DynamicLink);
app.component("banner", Banner);
app.component("product-box", ProductBox);
app.component("vue-number-input", VueNumberInput);

init(store, router);
const head = createHead()
app.mixin(VueHeadMixin)
app.use(head);
app.use(vuetify);
app.use(VueSocialSharing);
app.use(VueTelInput, globalOptions);
app.use(store);
app.use(router);
app.use(i18n);
// DEVIATION FROM BEST PRACTICE: Global mixins are discouraged in Vue 3.
// This makes code harder to reason about. Logic should be extracted to composables.
app.mixin(Mixin);
app.use(plugins);
app.provide(HelperClass);
app.mount("#app");
