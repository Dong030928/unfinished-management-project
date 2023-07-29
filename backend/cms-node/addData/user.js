// 新增 userinfo 表 数据

const userinfoDB = require('../schemas/userinfo')

userinfoDB.create({
  username: '董兴震',
  password: 'dxz123456',
  admin: true,
})
