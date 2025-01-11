import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import ContainerNew from '../../common/components/Container';
import CustomTextNew from '../../common/components/CustomText';
import MainHeader from '../../common/components/MainHeader';
import CustomInputNew from '../../common/components/CustomInput';
import {useForm, useFormState} from 'react-hook-form';
import {COLORS} from '../../common/constant/Themes';
import CustomButtonNew from '../../common/components/CustomButton';
import Images from '../../common/constant/Images';
import {RootStackScreenProps} from '~/navigations/RootStack';
import {useRootStore} from '../../stores/rootStore';
import {observer} from 'mobx-react-lite';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface PayloadType {
  link: string;
}

const initValue = {
  link: '',
};

const AddConnection = observer<RootStackScreenProps<'AddConnection'>>(
  ({navigation}) => {
    const rootStore = useRootStore();
    const [connections, setConnections] = useState<string[]>([]);
    const {control, handleSubmit, register, setValue, reset, getFieldState} =
      useForm({
        defaultValues: initValue,
      });
    const {isDirty} = useFormState({control});

    const onSubmit = (data: PayloadType) => {
      const payload = {
        link: data?.link,
        checked: true,
      };

      if (payload.link.trim()) {
        rootStore.addUrl(payload.link.trim());
        rootStore.setSelectedUrl(payload.link.trim());
        navigation.goBack();
      }
    };
    return (
      <ContainerNew
        header={<MainHeader routeName="Add_Connection" />}
        footer={
          <CustomButtonNew
            disabled={isDirty}
            btnText="Done"
            onBtnPress={handleSubmit(onSubmit)}
            btnstyle={styles.btn}
            btnTextStyle={styles.btnTxt}
          />
        }>
        <View style={styles.container}>
          <CustomTextNew text="Connection Link" txtSize={13} padBottom={20} />
          <CustomInputNew
            setValue={setValue}
            control={control}
            name="link"
            label="Enter Connection link"
            rules={{required: true}}
          />
          <CustomTextNew
            text="Scan here"
            txtSize={13}
            padBottom={20}
            padTop={20}
          />
          <TouchableOpacity
            onPress={() => navigation.navigate('ScanQrConnection')}>
            <View style={styles.buttonContainer}>
              <Image source={Images.QrCodeImage} style={styles.image} />
              <Text style={styles.buttonText}>Tap to Scan Image</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ContainerNew>
    );
  },
);

export default AddConnection;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  buttonContainer: {
    borderRadius: 4,
    height: 44,
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.lightGray6,
    gap: 4,
  },
  buttonText: {
    fontSize: 14.5,
    fontWeight: '400',
    alignSelf: 'center',
    color: COLORS.black,
  },
  image: {
    height: 20,
    width: 20,
    marginLeft: 18,
  },
  btn: {
    height: 54,
    paddingVertical: 0,
    justifyContent: 'center',
  },
  btnTxt: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 20,
    alignSelf: 'center',
  },
});
