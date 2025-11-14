import { Icon } from "@iconify/react";
import { useContext, useEffect, useState, type ReactNode } from "react";
import { z } from "zod";
import { DropDown } from "../../components/DftComponents";
import Header from "../../components/Header";
import Window from "../../components/Window";
import { AlertContext } from "../../contexts/alertContext";
import type { ShoeForm, ShoeProps } from "../../controllers/Shoe/shoeController";
import type { ShoeTypeProps } from "../../controllers/ShoeType/shoeTypeController";
import { callDeleteShoe, callGetShoes, callInsertShoes, callUpdateShoes } from "../../services/Shoe/shoeService";
import { callGetShoesTypes } from "../../services/ShoeType/shoeTypeService";
import { zeroInput } from "../../utils/zeroInput";
import { hZodValidate } from "../../utils/zodValidate";
import { DeleteConfirmBox, ManageCotainer, ManageHeader, ManageShoesBody, MButtonsBox, MDeleteButton, MHeaderButton, MInput, MSaveButton, MShoeCard_, MShoeIcon, MShoesContainer, MShoeSubtitle, MShoeTitle, ShoeEditorBody } from "./styles";

export default function ManageShoes() {
  const [shoes, setShoes] = useState<ShoeProps[]>([]);
  const [manageOpen, setManageOpen] = useState<boolean>(false);
  const [windowChild, setWindowChild] = useState<ReactNode>(null);
  const [windowTitle, setWindowTitle] = useState<string>("");
  
  useEffect(() => {
    callGetShoes().then((res) => {
      if (res) setShoes(res);
    });
  }, []);

  return(
    <ManageShoesBody>
      {manageOpen && <Window
        title={windowTitle}
        onClose={() => setManageOpen(false)}
        height="250px"
      >
        {windowChild}
      </Window>}
      <Header/>
      <ManageCotainer>
        <ManageHeader>
          <MHeaderButton
            onClick={() => {
              setWindowChild(<ShoeEditor
                type="insert" 
                onSuccess={() => {
                  setManageOpen(false);
                  setWindowChild(null);
                  callGetShoes().then((res) => {
                    if (res) setShoes(res);
                  });
                }} />);
              setWindowTitle("Inserir calçado");
              setManageOpen(true);
            }}
          >
            <Icon icon="ph:sneaker-move-light" />
            <Icon icon="simple-line-icons:plus" />
          </MHeaderButton>
        </ManageHeader>
        <MShoesContainer>
          {shoes.sort((a, b) => a.name.localeCompare(b.name)).map((shoe: ShoeProps) => (
            <MShoeCard
              key={shoe.id}
              shoeData={shoe}
              onClick={() => {
                setWindowChild(<ShoeEditor
                  shoeData={shoe}
                  type="update" 
                  onSuccess={() => {
                    setManageOpen(false);
                    setWindowChild(null);
                    callGetShoes().then((res) => {
                      if (res) setShoes(res);
                    });
                  }} />)
                setWindowTitle("Editar calçado");
                setManageOpen(true);
              }}
            />
          ))}
        </MShoesContainer>
      </ManageCotainer>
    </ManageShoesBody>
  )
}

interface MShoeCardProps {
  shoeData: ShoeProps;
  onClick?: () => void;
}

function MShoeCard({ shoeData, onClick }: MShoeCardProps) {
  return(
    <MShoeCard_
      onClick={onClick}
    >
      <MShoeTitle>{shoeData.name}</MShoeTitle>
      <MShoeSubtitle>
        <span>Código: </span>
        {shoeData.id}
      </MShoeSubtitle>
      <MShoeIcon>
        <Icon icon="ph:sneaker-move-light" />
      </MShoeIcon>
    </MShoeCard_>
  )
}

interface ShoeEditorProps {
  onSuccess?: () => void;
  type: 'insert' | 'update';
  shoeData?: ShoeProps;
}

function ShoeEditor({ onSuccess, type, shoeData }: ShoeEditorProps) {
  const [shoeTypes, setShoeTypes] = useState<ShoeTypeProps[]>([]);
  const { setAlert } = useContext(AlertContext);
  const [deleteOpen, setDeleteOpen] = useState<boolean>(false);

  useEffect(() => {
    callGetShoesTypes().then((res) => {
      if (res) setShoeTypes(res);
    });
  }, []);

  const [shoeData_, setShoeData] = useState<ShoeForm>({
    id: shoeData?.id || undefined,
    name: shoeData?.name || '',
    price: shoeData?.price || 0,
    shoe_type_id: shoeData?.shoe_type.id || -1
  } as ShoeForm);

  const insertSchema = z.object({
    name: z.string().min(1, 'Insira um nome para o calçado'),
    price: z.number().min(1, 'Insira um preço para o calçado'),
    shoe_type_id: z.number().min(1, 'Selecione um tipo de calçado'),
  });

  return(
    <>
      <ShoeEditorBody>
        {deleteOpen &&<Window
          title='Confirmar deleção'
          height="250px"
          onClose={() => setDeleteOpen(false)}
        >
          <DeleteConfirmBox>
            <span>
              {`Tem certeza que deseja deletar este calçado?
              Não será possivel desfazer essa operação!
              `}
            </span>
            <MButtonsBox>
              <MDeleteButton
                onClick={() => {
                  setDeleteOpen(false);
                  callDeleteShoe(shoeData_.id!).then(() => {
                    setAlert({
                      type: 'success',
                      message: 'Calçado deletado com sucesso!',
                    });
                    onSuccess?.();
                  });
                }}
              >
                Sim
              </MDeleteButton>
              <MSaveButton
                onClick={() => setDeleteOpen(false)}
              >
                Não
              </MSaveButton>
            </MButtonsBox>
          </DeleteConfirmBox>
        </Window>}
        <MInput
          placeholder="Nome"
          value={shoeData_.name}
          onChange={(e) => setShoeData({ ...shoeData_, name: e.target.value })}
        />
        <MInput
          placeholder="Valor"
          value={shoeData_.price}
          onChange={(e) => setShoeData({ ...shoeData_, price: Number(zeroInput(e)) })}
        />
        <DropDown
          title="Tipo"
          item={{
            id: shoeData?.id || -1,
            name: shoeData?.shoe_type.name || ''
          }}
          listItem={shoeTypes.map((item) => ({ id: item.id!, name: item.name }))}
          onItemClick={(item) => {
            setShoeData({ ...shoeData_, shoe_type_id: item.id });
          }}
        />
      </ShoeEditorBody>
      <MButtonsBox>
        <MSaveButton
          onClick={() => hZodValidate(() => {
            if (type === "insert") {
              callInsertShoes(shoeData_).then(() => {
                setAlert({
                  message: "Calçado cadastrado com sucesso",
                  type: "success"
                });
                onSuccess?.();
              });
            } else if (type === "update") {
              callUpdateShoes(shoeData_).then(() => {
                setAlert({
                  message: "Calçado atualizado com sucesso",
                  type: "success"
                });
                onSuccess?.();
              })
            }
          }, shoeData_, insertSchema)}
        >
          {type === "insert" ? "Cadastrar" : "Salvar"}
        </MSaveButton>
        {type === "update" && <MDeleteButton
          onClick={() => setDeleteOpen(true)}>
            Deletar
          </MDeleteButton>}
      </MButtonsBox>
    </>
  )
}