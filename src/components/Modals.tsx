import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Check,
  Calendar,
  Clock,
  Users,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  MapPin,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import {
  AMBIENTES,
  Ambiente,
  CAFE_INFO,
  MenuItem,
  TableDayOption,
  WEEK_DAYS,
  getTableSlots,
} from '../data/cafeData';
import { BrandBeanMark, MenuItemIllustration } from './RubberHoseArt';

interface CheckTableModalProps {
  isOpen: boolean;
  initialZone?: Ambiente['id'];
  onClose: () => void;
}

export const CheckTableModal: React.FC<CheckTableModalProps> = ({
  isOpen,
  initialZone = 'salao',
  onClose,
}) => {
  const [selectedZone, setSelectedZone] = useState<Ambiente['id']>(initialZone);
  const [selectedDayId, setSelectedDayId] = useState<TableDayOption['id']>('sabado');
  const [guests, setGuests] = useState<number>(2);
  const [selectedTime, setSelectedTime] = useState<string>('14:00');

  useEffect(() => {
    setSelectedZone(initialZone);
  }, [initialZone]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const selectedDay = useMemo(
    () => WEEK_DAYS.find((d) => d.id === selectedDayId) || WEEK_DAYS[4],
    [selectedDayId]
  );

  const selectedAmbiente = useMemo(
    () => AMBIENTES.find((a) => a.id === selectedZone) || AMBIENTES[0],
    [selectedZone]
  );

  const slots = useMemo(
    () => getTableSlots(selectedDayId, selectedZone, guests),
    [selectedDayId, selectedZone, guests]
  );

  // Mantém um horário disponível selecionado automaticamente quando dia/local mudam
  useEffect(() => {
    if (!selectedDay.isOpen) {
      setSelectedTime('');
      return;
    }
    const current = slots.find((s) => s.time === selectedTime && s.status !== 'full');
    if (current) return;
    const firstAvailable = slots.find((s) => s.status !== 'full');
    setSelectedTime(firstAvailable ? firstAvailable.time : '');
  }, [selectedDay.isOpen, slots, selectedTime]);

  if (!isOpen) return null;

  const activeSlot = slots.find((s) => s.time === selectedTime && s.status !== 'full') || null;

  const whatsappMessage = activeSlot
    ? `Olá! Conferi a mesa no site da Coffe: ${selectedDay.label}, ${activeSlot.spokenTime} (${activeSlot.time}), no ambiente ${selectedAmbiente.name} para ${guests} ${guests === 1 ? 'pessoa' : 'pessoas'}. Gostaria desse horário!`
    : '';

  const whatsappUrl = whatsappMessage
    ? `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161310]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="check-table-modal-title"
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FAF5E8] ink-box p-6 sm:p-8 text-[#161310]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de disponibilidade"
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border-2 border-[#161310] bg-[#FFFDF6] hover:bg-[#EDE2C8] cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-5">
          {/* Modal Header */}
          <div className="pr-10 space-y-1 border-b-2 border-[#161310] pb-4 flex items-start gap-3">
            <BrandBeanMark className="w-10 h-10 shrink-0 hidden sm:block animate-rubber-bob" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4F311C]">
                Consulta de Disponibilidade · Coffe
              </p>
              <h3
                id="check-table-modal-title"
                className="font-display text-2xl sm:text-3xl font-extrabold"
              >
                Conferir Mesa &amp; Horários
              </h3>
              <p className="text-xs text-[#3A3128] mt-1">
                Escolha o local, o dia e clique em um horário disponível para enviar sua mensagem pronta no WhatsApp.
              </p>
            </div>
          </div>

          {/* 1. Local / Ambiente */}
          <div className="space-y-2">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3A3128]">
              <MapPin className="w-3.5 h-3.5 text-[#4F311C]" />
              <span>1. Escolha o Local</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {AMBIENTES.map((amb) => {
                const active = selectedZone === amb.id;
                return (
                  <button
                    key={amb.id}
                    type="button"
                    onClick={() => setSelectedZone(amb.id)}
                    className={`text-left p-3 border-2 border-[#161310] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#161310] text-[#FFFDF6]'
                        : 'bg-[#FFFDF6] text-[#161310] hover:bg-[#EDE2C8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm">{amb.name}</span>
                      <span className="font-mono-tabular text-[11px] opacity-85 shrink-0">
                        {amb.capacity}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Dia da Semana & Quantidade de Pessoas */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            <div className="sm:col-span-8 space-y-2">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3A3128]">
                <Calendar className="w-3.5 h-3.5 text-[#4F311C]" />
                <span>2. Escolha o Dia</span>
              </span>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                {WEEK_DAYS.map((day) => {
                  const active = selectedDayId === day.id;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => setSelectedDayId(day.id)}
                      className={`py-2 px-1.5 border-2 border-[#161310] text-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#161310] text-[#FFFDF6]'
                          : day.isOpen
                            ? 'bg-[#FFFDF6] text-[#161310] hover:bg-[#EDE2C8]'
                            : 'bg-[#EDE2C8]/60 text-[#3A3128] hover:bg-[#EDE2C8]'
                      }`}
                    >
                      <span className="block font-display font-extrabold text-xs">
                        {day.shortLabel}
                      </span>
                      <span className="block text-[10px] opacity-80 leading-tight">
                        {day.isOpen ? 'Aberto' : 'Fechado'}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] font-semibold text-[#4F311C]">
                {selectedDay.label}: {selectedDay.hoursLabel}
              </p>
            </div>

            <div className="sm:col-span-4 space-y-2">
              <label
                htmlFor="check-guests"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3A3128]"
              >
                <Users className="w-3.5 h-3.5 text-[#4F311C]" />
                <span>Pessoas</span>
              </label>
              <select
                id="check-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-[#FFFDF6] border-2 border-[#161310] text-sm font-mono-tabular font-bold focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'pessoa' : 'pessoas'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3. Horários e Disponibilidade */}
          <div className="space-y-2.5">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3A3128]">
              <Clock className="w-3.5 h-3.5 text-[#4F311C]" />
              <span>3. Horários &amp; Disponibilidade</span>
            </span>

            {!selectedDay.isOpen ? (
              <div className="border-2 border-dashed border-[#161310] bg-[#FFFDF6] p-5 text-center space-y-1.5">
                <p className="font-display font-bold text-base">
                  Casa fechada às segundas-feiras
                </p>
                <p className="text-xs text-[#3A3128]">
                  As segundas são dedicadas à nossa torrefação artesanal semanal. Selecione um dia de terça a domingo acima para conferir os horários disponíveis.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                {slots.map((slot) => {
                  const isFull = slot.status === 'full';
                  const isSelected = activeSlot?.time === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={isFull}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`p-2.5 border-2 border-[#161310] text-left transition-all ${
                        isFull
                          ? 'bg-[#EDE2C8]/50 text-[#3A3128]/70 border-dashed cursor-not-allowed'
                          : isSelected
                            ? 'bg-[#161310] text-[#FFFDF6] shadow-[3px_3px_0_#4F311C] cursor-pointer'
                            : 'bg-[#FFFDF6] text-[#161310] hover:bg-[#EDE2C8] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-1">
                        <span
                          className={`font-mono-tabular font-extrabold text-base ${
                            isFull ? 'line-through' : ''
                          }`}
                        >
                          {slot.time}
                        </span>
                        <span className="text-[10px] font-semibold opacity-80 truncate">
                          {slot.periodLabel}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-1 text-[11px] font-bold">
                        {isSelected && <Check className="w-3 h-3 shrink-0" />}
                        <span className="truncate">{slot.statusLabel}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 4. Quadro de Resumo & Prévia da Mensagem */}
          {activeSlot ? (
            <div className="border-2 border-dashed border-[#161310] bg-[#FFFDF6] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161310]/20 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4F311C]">
                  Horário Selecionado · {activeSlot.statusLabel}
                </span>
                <span className="font-mono-tabular text-xs font-bold text-[#161310]">
                  {selectedDay.label} · {activeSlot.time} ({activeSlot.spokenTime})
                </span>
              </div>

              <div className="text-xs text-[#3A3128] space-y-1">
                <p>
                  <strong className="text-[#161310]">Local:</strong> {selectedAmbiente.name} ({guests}{' '}
                  {guests === 1 ? 'pessoa' : 'pessoas'})
                </p>
                <p className="italic bg-[#FAF5E8] border border-[#161310]/25 px-3 py-2 text-[#161310]">
                  “{whatsappMessage}”
                </p>
              </div>
            </div>
          ) : (
            selectedDay.isOpen && (
              <div className="border-2 border-dashed border-[#161310] bg-[#FFFDF6] p-4 text-xs text-[#3A3128]">
                Nenhuma mesa disponível com essa combinação de ambiente e pessoas. Tente escolher outro ambiente, dia ou número de pessoas.
              </div>
            )
          )}

          {/* 5. Botão para WhatsApp */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t-2 border-[#161310]/20">
            <button
              type="button"
              onClick={onClose}
              className="ink-btn-secondary px-5 py-3 text-sm font-bold cursor-pointer text-center"
            >
              Voltar ao Site
            </button>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-btn-primary px-6 py-3 text-sm font-bold inline-flex items-center justify-center gap-2 text-center"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>
                  Enviar no WhatsApp ({selectedDay.shortLabel}, {activeSlot?.spokenTime})
                </span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="px-6 py-3 text-sm font-bold border-2 border-[#161310]/40 bg-[#EDE2C8] text-[#3A3128] cursor-not-allowed inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Selecione um horário disponível</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export interface OrderItem {
  key: string;
  item: MenuItem;
  quantity: number;
  selectedOption?: string;
}

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToTray: (item: MenuItem, quantity: number, option?: string) => void;
  onCheckTableForItem: () => void;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  onClose,
  onAddToTray,
  onCheckTableForItem,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string>('');

  useEffect(() => {
    if (!item) return;
    setQuantity(1);
    const defaultOpt =
      item.customizableOptions?.milk?.[0] ||
      item.customizableOptions?.temperature?.[0] ||
      item.customizableOptions?.sweetness?.[0] ||
      '';
    setSelectedOption(defaultOpt);
  }, [item]);

  if (!item) return null;

  const optionList =
    item.customizableOptions?.milk ||
    item.customizableOptions?.temperature ||
    item.customizableOptions?.sweetness;

  const optionHeading = item.customizableOptions?.milk
    ? 'Escolha o Leite'
    : item.customizableOptions?.temperature
      ? 'Ponto / Temperatura'
      : 'Adoçamento';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161310]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-title"
    >
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#FAF5E8] ink-box p-6 sm:p-7 text-[#161310]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border-2 border-[#161310] bg-[#FFFDF6] hover:bg-[#EDE2C8] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-5">
          <div className="bg-[#FFFDF6] border-2 border-[#161310] p-4 flex items-center justify-center h-44">
            <MenuItemIllustration category={item.category} itemId={item.id} className="h-36 w-auto" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#4F311C]">{item.categoryLabel}</p>
            <div className="flex items-start justify-between gap-4">
              <h3 id="item-detail-title" className="font-display text-2xl font-extrabold leading-tight">
                {item.name}
              </h3>
              <span className="font-mono-tabular text-xl font-bold whitespace-nowrap shrink-0">
                R$ {item.price.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <p className="text-sm text-[#3A3128] leading-relaxed">{item.description}</p>
          </div>

          {item.details && (
            <div className="border-t-2 border-b-2 border-[#161310]/20 py-3 space-y-1.5 text-xs text-[#3A3128]">
              {item.details.prepMethod && (
                <div>
                  <strong className="text-[#161310]">Preparo:</strong> {item.details.prepMethod}
                </div>
              )}
              {item.details.serves && (
                <div>
                  <strong className="text-[#161310]">Porção:</strong> {item.details.serves}
                </div>
              )}
              {item.details.notes && (
                <div>
                  <strong className="text-[#161310]">Notas Sensoriais:</strong>{' '}
                  {item.details.notes.join(' · ')}
                </div>
              )}
              {item.details.pairing && (
                <div>
                  <strong className="text-[#161310]">Harmonização:</strong> {item.details.pairing}
                </div>
              )}
            </div>
          )}

          {optionList && optionList.length > 0 && (
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#3A3128]">
                {optionHeading}
              </span>
              <div className="flex flex-wrap gap-2">
                {optionList.map((opt) => {
                  const active = selectedOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      className={`px-3 py-1.5 text-xs font-semibold border-2 border-[#161310] cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#161310] text-[#FFFDF6]'
                          : 'bg-[#FFFDF6] text-[#161310] hover:bg-[#EDE2C8]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center border-2 border-[#161310] bg-[#FFFDF6]">
              <button
                type="button"
                aria-label="Diminuir quantidade"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2.5 hover:bg-[#EDE2C8] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 font-mono-tabular font-bold text-sm">{quantity}</span>
              <button
                type="button"
                aria-label="Aumentar quantidade"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2.5 hover:bg-[#EDE2C8] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCheckTableForItem();
                }}
                className="ink-btn-secondary px-4 py-2.5 text-xs sm:text-sm font-bold cursor-pointer"
              >
                Conferir Mesa
              </button>
              <button
                type="button"
                onClick={() => {
                  onAddToTray(item, quantity, selectedOption || undefined);
                  onClose();
                }}
                className="ink-btn-primary px-5 py-2.5 text-xs sm:text-sm font-bold cursor-pointer"
              >
                Adicionar (R$ {(item.price * quantity).toFixed(2).replace('.', ',')})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface OrderTrayModalProps {
  isOpen: boolean;
  items: OrderItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export const OrderTrayModal: React.FC<OrderTrayModalProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  if (!isOpen) return null;

  const total = items.reduce((acc, entry) => acc + entry.item.price * entry.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    setOrderSent(true);
    onClear();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#161310]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Sua comanda de degustação"
    >
      <div className="w-full max-w-md bg-[#FAF5E8] border-l-2 border-[#161310] h-full flex flex-col justify-between p-6 overflow-y-auto">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b-2 border-[#161310] pb-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <h3 className="font-display text-xl font-extrabold">Comanda da Casa</h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setOrderSent(false);
                onClose();
              }}
              aria-label="Fechar comanda"
              className="w-9 h-9 flex items-center justify-center border-2 border-[#161310] bg-[#FFFDF6] hover:bg-[#EDE2C8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {orderSent ? (
            <div className="border-2 border-[#161310] bg-[#FFFDF6] p-5 space-y-3 text-center">
              <div className="w-10 h-10 mx-auto flex items-center justify-center border-2 border-[#161310] bg-[#EDE2C8]">
                <Check className="w-5 h-5" />
              </div>
              <h4 className="font-display text-lg font-bold">Pedido Enviado ao Balcão!</h4>
              <p className="text-xs text-[#3A3128]">
                Obrigado, {customerName}. Seus itens já estão registrados para preparo na chegada ou retirada.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderSent(false);
                  onClose();
                }}
                className="ink-btn-primary px-5 py-2 text-xs font-bold cursor-pointer"
              >
                Fechar
              </button>
            </div>
          ) : items.length === 0 ? (
            <p className="text-sm text-[#3A3128] py-8 text-center">
              Nenhum item selecionado ainda. Escolha cafés, bruschettas ou sobremesas no cardápio.
            </p>
          ) : (
            <div className="space-y-3">
              {items.map((entry) => (
                <div
                  key={entry.key}
                  className="border-2 border-[#161310] bg-[#FFFDF6] p-3 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="font-display font-bold text-sm leading-snug">
                      {entry.item.name}
                    </div>
                    {entry.selectedOption && (
                      <div className="text-xs text-[#4F311C]">{entry.selectedOption}</div>
                    )}
                    <div className="font-mono-tabular text-xs font-bold">
                      R$ {(entry.item.price * entry.quantity).toFixed(2).replace('.', ',')}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      aria-label="Remover um"
                      onClick={() => onUpdateQty(entry.key, -1)}
                      className="w-7 h-7 border border-[#161310] flex items-center justify-center hover:bg-[#EDE2C8] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono-tabular text-xs font-bold w-5 text-center">
                      {entry.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Adicionar um"
                      onClick={() => onUpdateQty(entry.key, 1)}
                      className="w-7 h-7 border border-[#161310] flex items-center justify-center hover:bg-[#EDE2C8] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Excluir item"
                      onClick={() => onRemove(entry.key)}
                      className="w-7 h-7 border border-[#161310] flex items-center justify-center hover:bg-[#EDE2C8] cursor-pointer ml-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !orderSent && (
          <form onSubmit={handleCheckout} className="border-t-2 border-[#161310] pt-4 space-y-3">
            <div className="flex items-center justify-between text-base font-bold">
              <span>Total Estimado</span>
              <span className="font-mono-tabular text-lg">
                R$ {total.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <input
              type="text"
              required
              placeholder="Seu nome para identificar a comanda"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#FFFDF6] border-2 border-[#161310] text-sm focus:outline-none"
            />
            <button type="submit" className="w-full ink-btn-primary py-3 text-sm font-bold cursor-pointer">
              Confirmar Pedido na Comanda
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
