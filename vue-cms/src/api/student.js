import request from '@/utils/request'

export const getStudentList = (params) => {
  return request({
    url: '/student/studentList',
    params,
  })
}
export const getCourseObj = () => {
  return request({
    url: '/student/courseObj',
  })
}
