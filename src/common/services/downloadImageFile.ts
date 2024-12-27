import {Alert, Platform} from 'react-native';
import {getImageURL} from './getImage';
import RNFetchBlob from 'rn-fetch-blob';

export const downloadImageFile = async (id: string | number) => {
  if (!id) {
    Alert.alert('', 'Try Again', [
      {text: 'OK', onPress: () => console.log('OK Pressed')},
    ]);

    return;
  }
  const resImage = getImageURL(id);
  const {config, fs, ios} = RNFetchBlob;

  let PictureDir =
    Platform.OS === 'ios' ? fs.dirs.DocumentDir : fs.dirs.PictureDir;

  let options = {
    indicator: true,
    fileCache: true,
    appendExt: '.png',
    addAndroidDownloads: {
      useDownloadManager: true,
      notification: true,
      path: PictureDir + '/' + 'document.jpg',
      description: 'document',
    },
  };
  config(options)
    .fetch('GET', resImage)
    .then(res => {
      if (res?.data && Platform.OS === 'android') {
        Alert.alert('', 'Your visiting card download complete', [
          {text: 'OK', onPress: () => console.log('OK Pressed')},
        ]);
      }
      if (res?.data && Platform.OS === 'ios') {
        fs.writeFile(PictureDir, res?.data, 'base64');
        ios.previewDocument(res?.data);
      }
    });
};
