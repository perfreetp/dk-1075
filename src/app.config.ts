export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/add/index',
    'pages/assign/index',
    'pages/album/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#faf7f2',
    navigationBarTitleText: '旧物传承清单',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#9a8b7c',
    selectedColor: '#c47d5c',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '清单总览'
      },
      {
        pagePath: 'pages/add/index',
        text: '物品录入'
      },
      {
        pagePath: 'pages/assign/index',
        text: '分配确认'
      },
      {
        pagePath: 'pages/album/index',
        text: '故事相册'
      }
    ]
  }
})
