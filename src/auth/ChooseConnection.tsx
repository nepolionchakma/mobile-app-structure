import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import ContainerNew from '../common/components/Container';
import MainHeader from '../common/components/MainHeader';
import CustomTextNew from '../common/components/CustomText';
import BackArrow from 'react-native-vector-icons/AntDesign';
import Plus from 'react-native-vector-icons/Octicons';
import {COLORS} from '../common/constant/Themes';
import {Checkbox} from 'react-native-paper';
import RoundedButton from '../common/components/RoundedButton';

interface HeaderProps {
  title: string;
}

const PlusIcon = () => {
  return <Plus name="plus" size={24} color="gray" />;
};

const Last = () => {
  return (
    <RoundedButton
      child={<PlusIcon />}
      onPress={function (): void {
        throw new Error('Function not implemented.');
      }}></RoundedButton>
  );
};

const ChooseConnection = () => {
  const [checked, setChecked] = useState(false);
  return (
    <ContainerNew
      header={<MainHeader routeName="Choose_Connection" last={<Last />} />}>
      <View style={styles.connections}>
        <Checkbox
          uncheckedColor={COLORS.lightGray5}
          status={checked ? 'checked' : 'unchecked'}
          onPress={() => {
            setChecked(!checked);
          }}
        />
        <CustomTextNew text="Production" txtWeight={400} txtSize={15} />
      </View>
    </ContainerNew>
  );
};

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
    marginVertical: 20,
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
