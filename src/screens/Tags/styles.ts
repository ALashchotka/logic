import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  title: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 18,
    letterSpacing: -0.1,
    textAlign: 'center',
    color: '#39414B',
    paddingTop: 24,
  },

  content: {
    marginTop: 8,
  },
  contentContainer: {
    gap: 6,
    width: '50%',
    marginHorizontal: 'auto',
    paddingVertical: 10,
  },

  closeButton: {
    position: 'absolute',
  },
});
