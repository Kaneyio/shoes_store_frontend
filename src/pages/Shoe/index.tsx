import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import Header from "../../components/Header";
import type { ShoeProps } from "../../controllers/Shoe/shoeController";
import { callGetShoes } from "../../services/Shoe/shoeService";
import { HomeBody, ImageBox, MarkIcon, ShoeBuyButton, ShoeCard_, ShoeContainer, ShoeDescription, ShoeHeader, ShoeImage, ShoesContainer, ShoeSubTitle, ShoeTitle } from "./styles";

export default function Shoes() {
  const [shoes, setShoes] = useState<ShoeProps[]>([]);

  useEffect(() => {
    callGetShoes().then((res) => {
      if (res) setShoes(res);
    });
  }, []);

  return(
    <HomeBody>
      <Header/>
      <ShoeContainer>
        <ShoeHeader/>
        <ShoesContainer>
          {shoes.sort((a, b) => a.name.localeCompare(b.name)).map((shoe: ShoeProps) => (
            <ShoeCard
              key={shoe.id}
              shoeData={shoe}
            />
          ))}
        </ShoesContainer>
      </ShoeContainer>
    </HomeBody>
  )
}

function ShoeCard({ shoeData }: { shoeData: ShoeProps }) {
  return(
    <ShoeCard_>
      <ImageBox>
        <ShoeImage src="https://static.netshoes.com.br/produtos/tenis-new-balance-460-v4-masculino/06/39V-1380-006/39V-1380-006_zoom1.jpg?ts=1761210399&ims=326x"/>
      </ImageBox>
      <ShoeTitle>{shoeData.name}</ShoeTitle>
      <ShoeDescription>
        <ShoeSubTitle>
          <span>Tipo: </span>
          <span>{shoeData.shoe_type.name}</span>
        </ShoeSubTitle>
        {shoeData.shoe_type.attributes.map((attribute) => (
          <ShoeSubTitle key={attribute.id}>
            <span>{attribute.name}: </span>
            <span>{attribute.description}</span>
          </ShoeSubTitle>
        ))}
        <ShoeSubTitle>
          <span>Preço: </span>
          <span>R$ {shoeData.price}</span>
        </ShoeSubTitle>
      </ShoeDescription>
      <MarkIcon>
        <Icon icon="ph:sneaker-move-light" />
      </MarkIcon>
      <ShoeBuyButton
      >Comprar</ShoeBuyButton>
    </ShoeCard_>
  )
}