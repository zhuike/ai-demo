import { ElButton, ElSelect, ElInput } from 'element-plus';
import 'element-plus/theme-chalk/el-button.css';
import 'element-plus/theme-chalk/el-select.css';
import 'element-plus/theme-chalk/el-input.css';

export default {
  install(app) {
    app.use(ElButton);
    app.use(ElSelect);
    app.use(ElInput);
  }
};