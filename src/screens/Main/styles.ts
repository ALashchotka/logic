import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#7446EE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  tagContainer: {
    position: 'absolute',
    top: 12,
    backgroundColor: '#00000033',
    paddingVertical: 5,
    paddingLeft: 8,
    paddingRight: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  tag: {
    fontFamily: 'Nunito-ExtraBold',
    fontSize: 12,
    color: '#FFFFFF',
    marginRight: 3,
  },

  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    paddingHorizontal: 24,
    minWidth: '100%',
  },
});
