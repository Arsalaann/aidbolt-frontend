import { StyleSheet, Dimensions } from 'react-native';
const { height } = Dimensions.get('window');

export default StyleSheet.create({
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: height,
    backgroundColor: '#f4f3ff', // 🌙 Soft violet background
    paddingHorizontal: 25,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#5A42E7', // deep violet
    marginBottom: 12,
    textAlign: 'center',
  },

  text: {
    fontSize: 16,
    color: '#5a5686ff', // muted elegant violet
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 15,
    fontWeight: '600',
  },

  skip: {
    color: '#6C5CE7',
    borderWidth: 1,
    borderColor: '#6C5CE7',
    fontSize: 18,
    fontWeight: '500',
    marginLeft: 10,
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 10,
  },

  done: {
    color: '#ffffffff',
    backgroundColor: '#6C5CE7',
    fontSize: 18,
    fontWeight: '500',
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 10,
    marginRight: 10,
  },

  next: {
    color: '#6C5CE7',
    borderWidth: 1,
    borderColor: '#6C5CE7',
    fontSize: 18,
    fontWeight: '500',
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 10,
    marginRight: 10,
  },

  dot: {
    backgroundColor: '#D7CEFF',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: '#6C5CE7',
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  icon:{
    marginBottom:25
  }
});
