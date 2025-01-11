import {Linking, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import ContainerNew from '../../common/components/Container';
import MainHeader from '../../common/components/MainHeader';
import CustomButtonNew from '../../common/components/CustomButton';
import {useForm} from 'react-hook-form';
import QRCodeScanner from 'react-native-qrcode-scanner';
import {observer} from 'mobx-react-lite';
import {useRootStore} from '../../stores/rootStore';
import {RootStackScreenProps} from '../../navigations/RootStack';

interface PayloadType {
  link: string;
}

const initValue = {
  link: '',
};

const CustomMarker = () => (
  <View style={styles.customMarkerContainer}>
    <View style={styles.borderTopLeft} />
    <View style={styles.borderTopRight} />
    <View style={styles.borderBottomLeft} />
    <View style={styles.borderBottomRight} />
  </View>
);

const ScanQrConnection = observer<RootStackScreenProps<'ScanQrConnection'>>(
  ({navigation}) => {
    const rootStore = useRootStore();
    const {control, handleSubmit} = useForm({
      defaultValues: initValue,
    });

    const onSubmit = (data: PayloadType) => {
      const payload = {
        link: data?.link,
      };
      console.log(payload);
    };

    const onSuccess = (e: any) => {
      const url = JSON.parse(e.data);
      if (url) {
        rootStore.addUrl(url);
        rootStore.setSelectedUrl(url);
        navigation.navigate('ChooseConnection');
      }
    };

    return (
      <ContainerNew
        header={
          <MainHeader
            style={{color: 'red'}}
            routeName="Scan_QR_for_Connection"
          />
        }
        footer={
          <CustomButtonNew
            btnText="Scan QR Code"
            onBtnPress={handleSubmit(onSubmit)}
            btnstyle={styles.btn}
            btnTextStyle={styles.btnTxt}
          />
        }>
        <QRCodeScanner
          containerStyle={styles.container}
          cameraStyle={styles.camera}
          onRead={e => onSuccess(e)}
          reactivate={true}
          reactivateTimeout={3000}
          showMarker={true}
          customMarker={<CustomMarker />}
        />
      </ContainerNew>
    );
  },
);

export default ScanQrConnection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  camera: {
    height: 785,
  },
  btn: {
    height: 54,
    paddingVertical: 0,
    justifyContent: 'center',
    backgroundColor: '#F8D8D9',
  },
  btnTxt: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 20,
    alignSelf: 'center',
    color: 'red',
  },

  customMarkerContainer: {
    width: 250,
    height: 250,
    alignSelf: 'center',
    borderColor: '#0C5F20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  borderTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 40,
    height: 40,
    borderLeftWidth: 4,
    borderTopWidth: 4,
    borderColor: '#fff',
  },
  borderTopRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 40,
    height: 40,
    borderRightWidth: 4,
    borderTopWidth: 4,
    borderColor: '#fff',
  },
  borderBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 40,
    height: 40,
    borderLeftWidth: 4,
    borderBottomWidth: 4,
    borderColor: '#fff',
  },
  borderBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderRightWidth: 4,
    borderBottomWidth: 4,
    borderColor: '#fff',
  },
});
