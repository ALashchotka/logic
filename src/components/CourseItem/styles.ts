import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    backgroundColor: '#E5E8FE',
    width: 210,
    height: 210,
    borderRadius: 16,
  },
  imageContainer: {
    paddingVertical: 9,
    paddingHorizontal: 33,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  image: {
    height: 144,
    width: 144,
  },
  titleContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  title: {
    fontFamily: 'Nunito-ExtraBold',
    color: '#5A5776',
    fontSize: 14,
    textAlign: 'center',
  },
});
