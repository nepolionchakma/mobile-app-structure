import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import ContainerNew from '../../common/components/Container';
import MainHeader from '../../common/components/MainHeader';
import CustomTextNew from '../../common/components/CustomText';
import Plus from 'react-native-vector-icons/Octicons';
import {COLORS} from '../../common/constant/Themes';
import {Checkbox} from 'react-native-paper';
import RoundedButton from '../../common/components/RoundedButton';
import {observer} from 'mobx-react-lite';
import {RootStackScreenProps} from '~/navigations/RootStack';
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from '@react-navigation/native';
import {MMKV} from 'react-native-mmkv';
import {useRootStore} from '../../stores/rootStore';
import CustomFlatList from '../../common/components/CustomFlatList';

const PlusIcon = () => {
  return <Plus name="plus" size={24} color="gray" />;
};

const Last = () => {
  const navigation = useNavigation();
  return (
    <RoundedButton
      child={<PlusIcon />}
      onPress={() => navigation.navigate('AddConnection')}></RoundedButton>
  );
};

const ChooseConnection = observer(() => {
  const rootStore = useRootStore();

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      rootStore.hydrate();
    }
  }, [isFocused, rootStore.selectedUrl, rootStore.urls]);

  const handleCheckboxChange = (url: string) => {
    rootStore.setSelectedUrl(url);
  };

  return (
    <ContainerNew
      header={<MainHeader routeName="Choose_Connection" last={<Last />} />}
      isScrollView={false}>
      <CustomFlatList
        data={rootStore.urls}
        RenderItems={({item}: any) => (
          <View style={styles.connections}>
            <Checkbox
              uncheckedColor={COLORS.lightGray5}
              status={rootStore.isSelected(item) ? 'checked' : 'unchecked'}
              onPress={() => {
                handleCheckboxChange(item);
                console.log(item);
              }}
            />
            <CustomTextNew text={item} txtWeight={400} txtSize={15} />
          </View>
        )}
      />
    </ContainerNew>
  );
});
export default ChooseConnection;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 12,
    marginVertical: 20,
  },
  connections: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    marginHorizontal: 20,
    marginVertical: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 4,
    borderColor: COLORS.lightGray5,
  },
  backArrow: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 36,
    width: 36,
    backgroundColor: COLORS.lightGray3,
    borderRadius: 20,
  },
});
