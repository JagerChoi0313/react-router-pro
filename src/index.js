import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import reportWebVitals from './reportWebVitals';
import { RouterProvider } from 'react-router-dom';


import router from './router'

//声明式导航
//声明式导航是指通过在模板中通过'<link/>'组件描述出要跳转到哪里去，比如在后台管理系统的左侧菜单通常使用这种方式进行
//<link to="/article">文章页</link>
//语法说明：通过给组件的to属性指定要跳转到由路由path，组件会被渲染为浏览器支持的a链接，如果需要传参直接通过字符串拼接的方式拼接参数即可

//编程式导航
//编程式导航是通过‘useNaviagte'钩子得到导航的方法，然后通过调用方法以命令的形式进行路由的跳转，比如想在登录请求完毕后跳转就可以选择这种方式
//更加灵活

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
