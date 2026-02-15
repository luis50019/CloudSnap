import { Text, View } from "react-native";
import { styleHeaderTittle } from "./HeaderTittle.style";

interface PropsHeaderTittle {
  title: string;
  subtitle: string;
}

function HeaderTittle({ title, subtitle }: PropsHeaderTittle) {
  return (
        <View style={styleHeaderTittle.header}>
          <Text style={styleHeaderTittle.title}>{title}</Text>
          <Text style={styleHeaderTittle.subtitle}>{subtitle}</Text>
        </View> );
}

export default HeaderTittle;