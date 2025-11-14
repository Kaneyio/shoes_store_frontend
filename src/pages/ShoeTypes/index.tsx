import { Icon } from "@iconify/react";
import { useContext, useEffect, useState, type ReactNode } from "react";
import { z } from "zod";
import Header from "../../components/Header";
import Window from "../../components/Window";
import { AlertContext } from "../../contexts/alertContext";
import type { ShoeTypeForm, ShoeTypeProps, TypeAttributesProps } from "../../controllers/ShoeType/shoeTypeController";
import { callCreateShoeType, callDeleteShoeType, callGetShoesTypes, callUpdateShoeType, callUpsertShoeTypeAttributes } from "../../services/ShoeType/shoeTypeService";
import { hZodValidate } from "../../utils/zodValidate";
import { AttributeBox, AttributesContainer, DeleteAttributeButton, DeleteConfirmBox, InputTitledBox, NewAttributeButton, ShoeTypeBody, ShoeTypeButton, ShoeTypeButtonsBox, ShoeTypeCard_, ShoeTypeConfirmButton, ShoeTypeContainer, ShoeTypeDeleteButton, ShoeTypeEditorBody, ShoeTypeHeader, ShoeTypeIcon, ShoeTypeInput, ShoeTypeSaveButton, ShoeTypesContainer, ShoeTypeSubtitle, ShoeTypeTitle } from "./styles";

export default function ManageTypes() {
  const [shoesTypes, setShoesTypes] = useState<ShoeTypeProps[]>([]);
  const [manageOpen, setManageOpen] = useState<boolean>(false);
  const [windowChild, setWindowChild] = useState<ReactNode>(null);
  const [windowTitle, setWindowTitle] = useState<string>("");
  
  useEffect(() => {
    callGetShoesTypes().then((res) => {
      if (res) setShoesTypes(res);
    });
  }, []);

  return(
    <ShoeTypeBody>
      {manageOpen && <Window
        title={windowTitle}
        onClose={() => setManageOpen(false)}
        height="500px"
      >
        {windowChild}
      </Window>}
      <Header/>
      <ShoeTypeContainer>
        <ShoeTypeHeader>
          <ShoeTypeButton
            onClick={() => {
              setWindowChild(<ShoeTypeEditor
                type="insert" 
                onSuccess={() => {
                  setManageOpen(false);
                  setWindowChild(null);
                  callGetShoesTypes().then((res) => {
                    if (res) setShoesTypes(res);
                  });
                }} />);
              setWindowTitle("Inserir tipo de calçado");
              setManageOpen(true);
            }}
          >
            <Icon icon="mdi-light:tag"/>
            <Icon icon="simple-line-icons:plus" />
          </ShoeTypeButton>
        </ShoeTypeHeader>
        <ShoeTypesContainer>
          {shoesTypes.sort((a, b) => a.name.localeCompare(b.name)).map((shoeType: ShoeTypeProps) => (
            <ShoeTypeCard
              key={shoeType.id}
              shoeTypeData={shoeType}
              onClick={() => {
                setWindowChild(<ShoeTypeEditor
                  shoeTypeData={shoeType}
                  type="update" 
                  onSuccess={() => {
                    setManageOpen(false);
                    setWindowChild(null);
                    callGetShoesTypes().then((res) => {
                      if (res) setShoesTypes(res);
                    });
                  }} />)
                setWindowTitle("Editar tipo de calçado");
                setManageOpen(true);
              }}
            />
          ))}
        </ShoeTypesContainer>
      </ShoeTypeContainer>
    </ShoeTypeBody>
  )
}

interface ShoeTypeCardProps {
  shoeTypeData: ShoeTypeProps;
  onClick?: () => void;
}

function ShoeTypeCard({ shoeTypeData: shoeData, onClick }: ShoeTypeCardProps) {
  return(
    <ShoeTypeCard_
      onClick={onClick}
    >
      <ShoeTypeTitle>{shoeData.name}</ShoeTypeTitle>
      <ShoeTypeSubtitle>
        <span>Código: </span>
        {shoeData.id}
      </ShoeTypeSubtitle>
      <ShoeTypeIcon>
        <Icon icon="mdi-light:tag"/>
      </ShoeTypeIcon>
    </ShoeTypeCard_>
  )
}

interface ShoeTypeEditorProps {
  onSuccess?: () => void;
  type: 'insert' | 'update';
  shoeTypeData?: ShoeTypeProps;
}

function ShoeTypeEditor({ onSuccess, type, shoeTypeData }: ShoeTypeEditorProps) {
  const { setAlert } = useContext(AlertContext);
  const [deleteOpen, setDeleteOpen] = useState<boolean>(false);
  const [bulkAttributes, setBulkAttributes] = useState<TypeAttributesProps[]>(shoeTypeData?.attributes || []);

  const [shoeTypeData_, setShoeData] = useState<ShoeTypeForm>({
    id: shoeTypeData?.id || undefined,
    name: shoeTypeData?.name || '',
    attributes_ids: shoeTypeData?.attributes.map((attr) => attr.id) || []
  } as ShoeTypeForm);

  const newAttribute: TypeAttributesProps = {
    name: '',
    description: ''
  };

  const shoeTypeSchema = z.object({
    name: z.string().min(1, 'Insira um nome para o tipo de calçado'),
    attributes_ids: z.array(z.number()).min(0),
    attributes: z.array(
      z.object({
        name: z.string().min(1, 'Informe o nome de todos os atributos'),
        description: z.string().min(1, 'Informe a descrição de todos os atributos'),
      })
    ).optional(),
  });

  const payloadForValidation = {
    ...shoeTypeData_,
    attributes: bulkAttributes
  }

  return(
    <>
      <ShoeTypeEditorBody>
        {deleteOpen &&<Window
          title='Confirmar deleção'
          height="250px"
          onClose={() => setDeleteOpen(false)}
        >
          <DeleteConfirmBox>
            <span>
              {`Tem certeza que deseja deletar este tipo de calçado?
              Todos os atributos vinculados a ele também seram deletados!
              Não será possivel desfazer essa operação!
              `}
            </span>
            <ShoeTypeButtonsBox>
              <ShoeTypeDeleteButton
                onClick={() => {
                  setDeleteOpen(false);
                  callDeleteShoeType(shoeTypeData_.id!).then(() => {
                    setAlert({
                      type: 'success',
                      message: 'Tipo de calçado deletado com sucesso!',
                    });
                    onSuccess?.();
                  });
                }}
              >
                Sim
              </ShoeTypeDeleteButton>
              <ShoeTypeConfirmButton
                onClick={() => setDeleteOpen(false)}
              >
                Não
              </ShoeTypeConfirmButton>
            </ShoeTypeButtonsBox>
          </DeleteConfirmBox>
        </Window>}
        <ShoeTypeInput
          placeholder="Nome"
          style={{ fontWeight: 600 }}
          value={shoeTypeData_.name}
          onChange={(e) => setShoeData({ ...shoeTypeData_, name: e.target.value })}
        />
        <AttributesContainer>
          {bulkAttributes.map((attr, index) => (
            <AttributeBox
              key={index}
            >
              <InputTitledBox>
                Nome
                <ShoeTypeInput
                  value={attr.name}
                  onChange={(e) => setBulkAttributes(prev =>
                    prev.map((a, i) =>
                      i === index ? { ...a, name: e.target.value } : a
                    )
                  )}
                />
              </InputTitledBox>
              <InputTitledBox>
                Descrição
                <ShoeTypeInput
                  value={attr.description}
                  onChange={(e) => setBulkAttributes(prev =>
                    prev.map((a, i) =>
                      i === index ? { ...a, description: e.target.value } : a
                    )
                  )}
                />
              </InputTitledBox>
              <DeleteAttributeButton
                onClick={() => setBulkAttributes(prev => 
                  prev.filter((_, i) => i !== index)
                )}
              >
                <Icon icon="tabler:trash" />
              </DeleteAttributeButton>
            </AttributeBox>
          ))}
        </AttributesContainer>
          <NewAttributeButton
            onClick={() => setBulkAttributes(prev => [...prev, newAttribute])}
          >
            <Icon icon="icon-park-outline:tag" />
            <Icon icon="simple-line-icons:plus" />
          </NewAttributeButton>
      </ShoeTypeEditorBody>
      <ShoeTypeButtonsBox>
        <ShoeTypeSaveButton
          onClick={() => hZodValidate(() => {
            const action = type === "insert" ? callCreateShoeType : callUpdateShoeType;

            action?.(shoeTypeData_).then((shoeTypeData) => {
              callUpsertShoeTypeAttributes(shoeTypeData?.id as number, bulkAttributes).then(() => {
                setAlert({
                  message: `Dados do tipo de calçado ${type === "insert" ? "cadastrados" : "atualizados"} com sucesso`,
                  type: "success"
                });
                onSuccess?.();
              });
            });
            
          }, payloadForValidation, shoeTypeSchema)}
        >
          {type === "insert" ? "Cadastrar" : "Salvar"}
        </ShoeTypeSaveButton>
        {type === "update" && <ShoeTypeDeleteButton
          onClick={() => setDeleteOpen(true)}>
            Deletar
          </ShoeTypeDeleteButton>}
      </ShoeTypeButtonsBox>
    </>
  )
}