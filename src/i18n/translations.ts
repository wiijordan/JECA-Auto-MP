import { Language, PartCategoryId, PartGradeTier } from '../types';

export interface TranslationContent {
  nav: {
    home: string;
    usedCars: string;
    autoParts: string;
    motorcycles: string;
    cta: string;
  };
  hero: {
    leftEyebrow: string;
    leftTitle: string;
    leftBody: string;
    leftCta: string;
    rightEyebrow: string;
    rightTitle: string;
    rightBody: string;
    rightCta: string;
  };
  pillars: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    exploreCta: string;
    items: {
      usedCars: {
        index: string;
        title: string;
        subtitle: string;
        highlight: string;
      };
      autoParts: {
        index: string;
        title: string;
        subtitle: string;
        highlight: string;
      };
      motorcycles: {
        index: string;
        title: string;
        subtitle: string;
        highlight: string;
      };
    };
  };
  usedCars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    chainTitle: string;
    chainSteps: {
      step: string;
      title: string;
      description: string;
    }[];
    filters: {
      brand: string;
      model: string;
      powertrain: string;
      mileage: string;
      year: string;
      grade: string;
      searchPlaceholder: string;
      all: string;
      mileageLt20: string;
      mileage20to50: string;
      mileageGt50: string;
      reset: string;
      countLabel: string;
    };
    card: {
      year: string;
      mileage: string;
      fobPrice: string;
      gradePrefix: string;
      inspectBtn: string;
      kmUnit: string;
      serialLabel: string;
      mileagePending: string;
      selectForOrder: string;
      selectedForOrder: string;
    };
    selectionBar: {
      selectedCountLabel: string;
      totalFobLabel: string;
      clearSelection: string;
      openPreOrder: string;
    };
    emptyState: {
      title: string;
      desc: string;
      resetBtn: string;
    };
    modal: {
      title: string;
      serialLabel: string;
      vin: string;
      plate: string;
      color: string;
      powertrain: string;
      assemblyDate: string;
      catalytic: string;
      exteriorCheck: string;
      deduction: string;
      drClass: string;
      fobUsd: string;
      chaboshiReport: string;
      requestQuote: string;
      selectForOrder: string;
      selectedForOrder: string;
      close: string;
    };
    fx: {
      liveLabel: string;
      fallbackLabel: string;
      refreshBtn: string;
      roundingNote: string;
      dailyRefreshNote: string;
      refreshInventoryBtn: string;
    };
    preOrder: {
      title: string;
      subtitle: string;
      selectedVehicles: string;
      emptyNotice: string;
      removeVehicle: string;
      contactName: string;
      companyName: string;
      phone: string;
      email: string;
      country: string;
      shippingAddress: string;
      notes: string;
      totalFob: string;
      confirmBtn: string;
      sendingBtn: string;
      successTitle: string;
      successServerSent: string;
      successMailClient: string;
      orderIdLabel: string;
      openMailBtn: string;
      copySummaryBtn: string;
      copiedBtn: string;
      closeBtn: string;
      errorMsg: string;
      countries: string[];
      landedSectionTitle: string;
      destinationQuickLabel: string;
      fobSubtotalLabel: string;
      freightLabel: string;
      dutiesAndTaxesLabel: string;
      portBrokerLabel: string;
      totalLandedLabel: string;
      unitLandedPrefix: string;
      landedDisclaimer: string;
      reportLinkLabel: string;
      pendingInspection: string;
      tempVinNote: string;
    };
    models: {
      eyebrow: string;
      title: string;
      subtitle: string;
      brandBarLabel: string;
      allBrands: string;
      allPowertrains: string;
      priceRangeLabel: string;
      priceRanges: {
        all: string;
        under12k: string;
        from12kTo20k: string;
        from20kTo35k: string;
        over35k: string;
      };
      modelSelectLabel: string;
      allModels: string;
      searchPlaceholder: string;
      countLabel: string;
      refFobLabel: string;
      refYearLabel: string;
      refMileageLabel: string;
      viewDetailsBtn: string;
      referencePriceNotice: string;
      referencePriceNoteDetail: string;
      emptyTitle: string;
      emptyDesc: string;
      unitsAvailableLabel: string;
      cartShortcutLabel: string;
      modal: {
        modelIdLabel: string;
        refFobUsdLabel: string;
        refFobRmbLabel: string;
        yearRangeLabel: string;
        mileageRangeLabel: string;
        powertrainLabel: string;
        keyFeaturesTitle: string;
        summaryLabel: string;
        comfortLabel: string;
        performanceLabel: string;
        safetyTechLabel: string;
        noFeaturesNotice: string;
        availableUnitsTitle: string;
        availableUnitsLoading: string;
        availableUnitsEmpty: string;
        availableUnitsHint: string;
        requestSourcingBtn: string;
        selectUnitBtn: string;
        selectedUnitBtn: string;
        openPreOrderBtn: string;
        serialShort: string;
        vinShort: string;
        mileageShort: string;
        colorShort: string;
        fobShort: string;
        salesFobUsdLabel: string;
        conditionLabel: string;
        reportLinkLabel: string;
        pendingInspection: string;
        tempVinNote: string;
        allColorsLabel: string;
        selectAllVisibleBtn: string;
        clearVisibleBtn: string;
        close: string;
      };
      specs: {
        viewSpecsLink: string;
        backToOverview: string;
        title: string;
        allCategories: string;
        loading: string;
        error: string;
        retryBtn: string;
        verifiedAtLabel: string;
        openSheetBtn: string;
        refreshBtn: string;
      };
    };
  };
  autoParts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sellingPoints: {
      index: string;
      title: string;
      desc: string;
    }[];
    filters: {
      categoryLabel: string;
      gradeLabel: string;
      allCategories: string;
      allGrades: string;
      reset: string;
    };
    categories: Record<PartCategoryId, { title: string; subtitle: string }>;
    grades: Record<PartGradeTier, string>;
    emptySlotNote: string;
    requestCatalogBtn: string;
  };
  motorcycles: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sellingPoints: {
      index: string;
      title: string;
      desc: string;
    }[];
    configurator: {
      title: string;
      subtitle: string;
      segmentLabel: string;
      supplyModeLabel: string;
      segments: string[];
      supplyModes: string[];
      cta: string;
    };
  };
  inquiry: {
    title: string;
    subtitle: string;
    nameLabel: string;
    companyLabel: string;
    countryLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    subjectLabel: string;
    notesLabel: string;
    submitBtn: string;
    directEmailBtn: string;
    successTitle: string;
    successBody: string;
    closeBtn: string;
    countries: string[];
  };
  footer: {
    tagline: string;
    contactHeading: string;
    socialHeading: string;
    navigationHeading: string;
    languageHeading: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  pt: {
    nav: {
      home: 'Início',
      usedCars: 'Seminovos',
      autoParts: 'Autopeças',
      motorcycles: 'Motocicletas',
      cta: 'Cotação B2B',
    },
    hero: {
      leftEyebrow: 'INTEGRAÇÃO AUTOMOTIVA GLOBAL',
      leftTitle: 'Mobilidade de Alta Precisão para Parceiros Globais',
      leftBody:
        'A JECA AUTO integra cadeias globais de veículos e autopeças de alta engenharia, elevando o padrão de mobilidade e entregando qualidade certificada para distribuidores em todo o mundo.',
      leftCta: 'Explorar Seminovos',
      rightEyebrow: 'VISÃO AMÉRICA LATINA',
      rightTitle: 'Tecnologia Asiática. Acesso Universal.',
      rightBody:
        'Nascida da força industrial e da inovação asiática, a JECA AUTO democratiza tecnologia e desempenho automotivo—capacitando distribuidores da América Latina a levar produtos e serviços superiores a cada mercado.',
      rightCta: 'Parceria B2B',
    },
    pillars: {
      sectionEyebrow: 'PORTFÓLIO B2B',
      sectionTitle: 'Três Divisões Estratégicas de Exportação',
      sectionSubtitle:
        'Operação integrada da origem industrial asiática aos portos da América Latina com transparência técnica e suporte contínuo.',
      exploreCta: 'Acessar Divisão',
      items: {
        usedCars: {
          index: '01.',
          title: 'Veículos Seminovos Certificados',
          subtitle:
            'Inspeção independente em 6 etapas, proteção pré-embarque, fundo Goodwill de 2% para pós-venda e estoque sincronizado em tempo real.',
          highlight: '6 Etapas de Garantia · Goodwill 2%',
        },
        autoParts: {
          index: '02.',
          title: 'Autopeças & Acessórios OEM',
          subtitle:
            'Seleção técnica especializada diretamente com fabricantes homologados para sistemas de filtragem, ignição, chassi, palhetas e freios.',
          highlight: 'Qualidade Comprovada · Direto da Fábrica',
        },
        motorcycles: {
          index: '03.',
          title: 'Divisão de Motocicletas',
          subtitle:
            'Aquisição completa multimarcas em todas as cilindradas e fornecimento dedicado de peças de reposição para frotistas e distribuidores.',
          highlight: 'Todas as Categorias · Peças Dedicadas',
        },
      },
    },
    usedCars: {
      eyebrow: 'DIVISÃO DE VEÍCULOS SEMINOVOS',
      title: 'Estoque Certificado para Exportação',
      subtitle:
        'Cada unidade passa por auditoria técnica, preparo anticorrosivo de exportação e garantia pós-venda estruturada para revendedores latino-americanos.',
      chainTitle: 'Cadeia de Entrega e Proteção ao Parceiro JECA',
      chainSteps: [
        {
          step: '01.',
          title: 'Inspeção & Classificação Certificada',
          description:
            'Todos os veículos passam por vistoria profissional independente com atribuição oficial de grau técnico.',
        },
        {
          step: '02.',
          title: 'Auditoria Final JECA',
          description:
            'Engenheiros especialistas da JECA realizam conferência presencial final antes da liberação logística.',
        },
        {
          step: '03.',
          title: 'Detailing & Proteção Anticorrosiva',
          description:
            'Lavagem técnica detalhada e tratamento completo de proteção contra ferrugem no chassi antes do embarque.',
        },
        {
          step: '04.',
          title: 'Kit Interno Triplo Pré-Embarque',
          description:
            'Proteção interna em 3 peças (volante, bancos e alavanca/tapetes) aplicada antes do carregamento marítimo.',
        },
        {
          step: '05.',
          title: 'Fundo Goodwill de 2% no Pós-Venda',
          description:
            'Destinamos 2% do valor total do pedido ao Fundo Goodwill para atuar em conjunto na resolução de demandas locais.',
        },
        {
          step: '06.',
          title: 'Peças de Reposição & Suporte Técnico',
          description:
            'Fornecimento contínuo de componentes de manutenção e assistência técnica dedicada para sua operação.',
        },
      ],
      filters: {
        brand: 'Marca',
        model: 'Modelo',
        powertrain: 'Motorização',
        mileage: 'Quilometragem',
        year: 'Ano',
        grade: 'Classificação',
        searchPlaceholder: 'Buscar por modelo, VIN ou placa...',
        all: 'Todos',
        mileageLt20: 'Até 20.000 km',
        mileage20to50: '20.000 – 50.000 km',
        mileageGt50: 'Acima de 50.000 km',
        reset: 'Limpar Filtros',
        countLabel: 'veículos disponíveis',
      },
      card: {
        year: 'Ano',
        mileage: 'Quilometragem',
        fobPrice: 'Preço FOB (USD)',
        gradePrefix: 'Grau',
        inspectBtn: 'Laudo & Detalhes',
        kmUnit: 'km',
        serialLabel: 'Nº Série',
        mileagePending: 'A confirmar',
        selectForOrder: 'Selecionar',
        selectedForOrder: 'Selecionado',
      },
      selectionBar: {
        selectedCountLabel: 'veículo(s) selecionado(s)',
        totalFobLabel: 'FOB Total Estimado',
        clearSelection: 'Limpar carrinho',
        openPreOrder: 'Revisar carrinho e confirmar',
      },
      emptyState: {
        title: 'Nenhum veículo encontrado',
        desc: 'Ajuste os filtros selecionados ou limpe a busca para visualizar todo o inventário disponível.',
        resetBtn: 'Mostrar Todos os Veículos',
      },
      modal: {
        title: 'Ficha Técnica e Laudo de Inspeção',
        serialLabel: 'Número de Série',
        vin: 'Chassi (VIN)',
        plate: 'Registro / Placa',
        color: 'Cor Externa',
        powertrain: 'Motorização',
        assemblyDate: 'Previsão de Embarque',
        catalytic: 'Catalisador',
        exteriorCheck: 'Inspeção Estética & Interna',
        deduction: 'Ajuste Registrado (RMB)',
        drClass: 'Classificação D/R',
        fobUsd: 'Valor de Liquidação FOB (USD)',
        chaboshiReport: 'Abrir Laudo Oficial Chaboshi',
        requestQuote: 'Solicitar Cotação FOB',
        selectForOrder: 'Adicionar ao Pré-Pedido',
        selectedForOrder: 'Selecionado no Pré-Pedido',
        close: 'Fechar',
      },
      fx: {
        liveLabel: 'Câmbio em tempo real',
        fallbackLabel: 'Câmbio de referência',
        refreshBtn: 'Atualizar câmbio',
        roundingNote: 'Valores arredondados para cima de 100 em 100 USD',
        dailyRefreshNote: 'Atualização diária automática às 18:00',
        refreshInventoryBtn: 'Atualizar lista',
      },
      preOrder: {
        title: 'Pré-Pedido de Exportação B2B',
        subtitle: 'Revise os veículos selecionados e informe seus dados de contato e entrega para envio automático à equipe JECA AUTO.',
        selectedVehicles: 'Veículos Selecionados',
        emptyNotice: 'Selecione ao menos um veículo no estoque para gerar o pré-pedido.',
        removeVehicle: 'Remover',
        contactName: 'Nome do Responsável *',
        companyName: 'Empresa / Revendedora',
        phone: 'Telefone / WhatsApp *',
        email: 'E-mail Corporativo *',
        country: 'País de Destino *',
        shippingAddress: 'Endereço de Entrega / Porto de Destino *',
        notes: 'Observações Adicionais',
        totalFob: 'Total Estimado FOB (USD)',
        confirmBtn: 'Confirmar Pré-Pedido e Enviar',
        sendingBtn: 'Enviando Pré-Pedido...',
        successTitle: 'Pré-Pedido Confirmado',
        successServerSent: 'Seu pré-pedido foi registrado e enviado automaticamente para General@jecaauto.com.',
        successMailClient: 'Pré-pedido registrado! Caso seu cliente de e-mail não tenha aberto automaticamente, utilize o botão abaixo para concluir o envio para General@jecaauto.com.',
        orderIdLabel: 'Código do Pedido',
        openMailBtn: 'Abrir no Cliente de E-mail',
        copySummaryBtn: 'Copiar Resumo do Pedido',
        copiedBtn: 'Copiado',
        closeBtn: 'Concluir',
        errorMsg: 'Preencha todos os campos obrigatórios e mantenha pelo menos 1 veículo selecionado.',
        countries: ['Brasil', 'México', 'Guatemala', 'Costa Rica', 'Panamá', 'Honduras', 'El Salvador', 'Nicarágua', 'Belize', 'Chile', 'Colômbia', 'Peru', 'Argentina', 'Equador', 'Uruguai', 'República Dominicana', 'Outro'],
        landedSectionTitle: 'Estimativa de Custo Pós-Desembaraço Aduaneiro',
        destinationQuickLabel: 'País de Destino (Simulação Aduaneira)',
        fobSubtotalLabel: 'Subtotal FOB Veículos',
        freightLabel: 'Frete Marítimo & Seguro Est. (CIF)',
        dutiesAndTaxesLabel: 'Tarifa de Importação, Cilindrada & Impostos',
        portBrokerLabel: 'Despacho Aduaneiro & Taxas Portuárias',
        totalLandedLabel: 'Custo Total Pós-Desembaraço Estimado',
        unitLandedPrefix: 'Pós-Desembaraço Est.',
        landedDisclaimer: '* Estimativa referencial calculada por cilindrada, motorização e país de destino; valores finais sujeitos à avaliação CIF aduaneira e homologação local.',
        reportLinkLabel: 'Ver laudo',
        pendingInspection: 'Inspeção pendente',
        tempVinNote: 'Ref. temp.',
      },
      models: {
        eyebrow: 'CATÁLOGO DE MODELOS SEMINOVOS',
        title: 'Modelos de Referência para Exportação',
        subtitle:
          'Selecione uma marca oficial acima ou filtre por motorização e faixa de preço para consultar especificações, recursos-chave e valores FOB de referência.',
        brandBarLabel: 'Marcas Disponíveis',
        allBrands: 'Todas as Marcas',
        allPowertrains: 'Todas',
        priceRangeLabel: 'Faixa de Preço (FOB USD)',
        priceRanges: {
          all: 'Todos os Preços',
          under12k: 'Até $12.000',
          from12kTo20k: '$12.000 – $20.000',
          from20kTo35k: '$20.000 – $35.000',
          over35k: 'Acima de $35.000',
        },
        modelSelectLabel: 'Modelo',
        allModels: 'Todos os Modelos',
        searchPlaceholder: 'Buscar por ID, marca, modelo ou versão...',
        countLabel: 'modelos encontrados',
        refFobLabel: 'FOB Referência',
        refYearLabel: 'Ano Ref.',
        refMileageLabel: 'Quilometragem Ref.',
        viewDetailsBtn: 'Ver Especificações e Recursos',
        referencePriceNotice: 'Este preço é apenas para referência.',
        referencePriceNoteDetail:
          'Os valores FOB USD exibidos são referências estimadas para planejamento de compras. A cotação final depende do ano exato, quilometragem, estado de conservação e laudo individual da unidade.',
        emptyTitle: 'Nenhum modelo encontrado',
        emptyDesc: 'Ajuste os filtros de marca, motorização ou faixa de preço para visualizar todo o catálogo.',
        unitsAvailableLabel: 'em estoque',
        cartShortcutLabel: 'Carrinho de cotação',
        modal: {
          modelIdLabel: 'ID do Modelo',
          refFobUsdLabel: 'Preço FOB Referência (USD)',
          refFobRmbLabel: 'Referência FOB (RMB)',
          yearRangeLabel: 'Faixa de Ano',
          mileageRangeLabel: 'Faixa de Quilometragem',
          powertrainLabel: 'Motorização / Cilindrada',
          keyFeaturesTitle: 'Principais Recursos (Key Features)',
          summaryLabel: 'Visão Geral',
          comfortLabel: '1. Conforto e Interior',
          performanceLabel: '2. Motorização e Desempenho',
          safetyTechLabel: '3. Segurança e Tecnologia',
          noFeaturesNotice: 'Especificações detalhadas deste modelo em atualização.',
          availableUnitsTitle: 'Unidades Disponíveis para Venda',
          availableUnitsLoading: 'Verificando unidades em estoque para este ID...',
          availableUnitsEmpty: 'Atualmente não há unidades físicas publicadas para este ID de modelo.',
          availableUnitsHint: 'Assim que lotes específicos forem vinculados a este ID, eles serão exibidos aqui para adição direta ao carrinho de cotação.',
          requestSourcingBtn: 'Solicitar Busca / Cotação deste Modelo',
          selectUnitBtn: 'Adicionar ao carrinho',
          selectedUnitBtn: 'No carrinho',
          openPreOrderBtn: 'Carrinho e confirmar',
          serialShort: 'Série',
          vinShort: 'VIN',
          mileageShort: 'Km',
          colorShort: 'Cor',
          fobShort: 'FOB',
          salesFobUsdLabel: 'Preço de Venda FOB (USD)',
          conditionLabel: 'Condição',
          reportLinkLabel: 'Ver laudo de inspeção',
          pendingInspection: 'Inspeção pendente',
          tempVinNote: 'Ref. temp.',
          allColorsLabel: 'Todas as cores',
          selectAllVisibleBtn: 'Selecionar todas',
          clearVisibleBtn: 'Desmarcar',
          close: 'Fechar',
        },
        specs: {
          viewSpecsLink: 'Ver Ficha Técnica Completa',
          backToOverview: 'Voltar ao Resumo',
          title: 'Ficha Técnica e Configuração',
          allCategories: 'Todas',
          loading: 'Carregando ficha técnica do Google Drive...',
          error: 'Não foi possível carregar a ficha técnica deste modelo.',
          retryBtn: 'Tentar Novamente',
          verifiedAtLabel: 'Verificado em',
          openSheetBtn: 'Abrir Planilha Original',
          refreshBtn: 'Atualizar',
        },
      },
    },
    autoParts: {
      eyebrow: 'AUTOPEÇAS & COMPONENTES',
      title: 'Engenharia de Reposição Direta de Fábrica',
      subtitle:
        'Fornecimento B2B estruturado para distribuidores latino-americanos com foco em confiabilidade mecânica e margem competitiva.',
      sellingPoints: [
        {
          index: '01.',
          title: 'Seleção Técnica Especializada',
          desc: 'Curadoria rigorosa de aplicações compatíveis com a frota circulante da América Latina.',
        },
        {
          index: '02.',
          title: 'Qualidade Comprovada em Mercado',
          desc: 'Componentes testados em condições severas de rodagem e validados por distribuidores parceiros.',
        },
        {
          index: '03.',
          title: 'Parceria Direta com Fabricantes',
          desc: 'Negociação direta na linha de produção asiática, eliminando intermediários e garantindo rastreabilidade.',
        },
      ],
      filters: {
        categoryLabel: 'Categoria',
        gradeLabel: 'Nível de Qualidade',
        allCategories: 'Todas as Categorias',
        allGrades: 'Todos os Níveis',
        reset: 'Redefinir',
      },
      categories: {
        filters: {
          title: 'Sistemas de Filtragem',
          subtitle: 'Filtros de óleo, ar, combustível e cabine',
        },
        ignition: {
          title: 'Sistema de Ignição',
          subtitle: 'Velas de irídio, bobinas e cabos de alta tensão',
        },
        chassis: {
          title: 'Sistema de Chassi',
          subtitle: 'Bandejas, pivôs, bieletas e amortecedores',
        },
        wipers: {
          title: 'Sistema de Limpadores',
          subtitle: 'Palhetas aerodinâmicas e braços articulados',
        },
        brakes: {
          title: 'Sistema de Freios',
          subtitle: 'Discos ventilados, pastilhas cerâmicas e pinças',
        },
      },
      grades: {
        OEM: 'OEM Original',
        OES: 'OES Reforçado',
        Aftermarket: 'Aftermarket Pro',
      },
      emptySlotNote: 'Especificações de catálogo em atualização — consulte lista técnica completa',
      requestCatalogBtn: 'Solicitar Lista OEM',
    },
    motorcycles: {
      eyebrow: 'DIVISÃO DE MOTOCICLETAS',
      title: 'Aquisição Multimarcas & Peças Dedicadas',
      subtitle:
        'Soluções completas de importação para revendedores de duas rodas na América Latina, do modelo urbano à frota utilitária.',
      sellingPoints: [
        {
          index: '01.',
          title: 'Aquisição Multimarcas em Todas as Categorias',
          desc: 'Curadoria e compra centralizada de motocicletas Street, Trail/Adventure, Scooter, Cub e Cargo de trabalho diretamente dos principais polos asiáticos, em lotes CBU ou CKD.',
        },
        {
          index: '02.',
          title: 'Fornecimento Dedicado de Peças para Motocicletas',
          desc: 'Abastecimento contínuo de conjuntos de motor, kits de transmissão, sistemas de freio, chicotes elétricos e carenagens consolidados em contêiner para pós-venda garantido.',
        },
      ],
      configurator: {
        title: 'Configurar Solicitação de Fornecimento',
        subtitle: 'Selecione o perfil de demanda para receber nossa tabela FOB atualizada.',
        segmentLabel: 'Categoria de Motocicleta',
        supplyModeLabel: 'Modalidade de Fornecimento',
        segments: ['Street / Urbana', 'Trail / Adventure', 'Scooter / Elétrica', 'Cargo / Trabalho'],
        supplyModes: ['Unidades Completas (CBU)', 'Lote Desmontado (CKD)', 'Contêiner de Peças Dedicadas'],
        cta: 'Solicitar Cotação de Motocicletas',
      },
    },
    inquiry: {
      title: 'Solicitação Comercial B2B',
      subtitle: 'Nossa equipe de exportação responderá com cotação FOB e cronograma de embarque.',
      nameLabel: 'Nome Completo',
      companyLabel: 'Empresa / Distribuidora',
      countryLabel: 'País de Destino',
      emailLabel: 'E-mail Corporativo',
      whatsappLabel: 'Telefone / WhatsApp',
      subjectLabel: 'Divisão / Produto de Interesse',
      notesLabel: 'Observações (Volume, Porto de Destino)',
      submitBtn: 'Enviar Solicitação',
      directEmailBtn: 'Abrir no Cliente de E-mail',
      successTitle: 'Solicitação Registrada',
      successBody:
        'Recebemos seus dados comerciais. Nossa equipe responderá pelo e-mail General@jecaauto.com ou WhatsApp +86 133 7197 0280.',
      closeBtn: 'Concluir',
      countries: ['Brasil', 'México', 'Guatemala', 'Costa Rica', 'Panamá', 'Honduras', 'El Salvador', 'Nicarágua', 'Belize', 'Chile', 'Colômbia', 'Peru', 'Argentina', 'Equador', 'Uruguai', 'República Dominicana', 'Outro'],
    },
    footer: {
      tagline: 'Integração global de veículos, autopeças e motocicletas com engenharia asiática para a América Latina.',
      contactHeading: 'Contato Comercial',
      socialHeading: 'Redes Sociais',
      navigationHeading: 'Divisões',
      languageHeading: 'Idioma',
      copyright: '© 2026 JECA AUTO. Todos os direitos reservados.',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      usedCars: 'Seminuevos',
      autoParts: 'Autopartes',
      motorcycles: 'Motocicletas',
      cta: 'Cotización B2B',
    },
    hero: {
      leftEyebrow: 'INTEGRACIÓN AUTOMOTRIZ GLOBAL',
      leftTitle: 'Movilidad de Alta Precisión para Socios Globales',
      leftBody:
        'JECA AUTO integra cadenas globales de vehículos y autopartes de ingeniería avanzada, elevando el estándar de movilidad y ofreciendo calidad certificada para distribuidores en todo el mundo.',
      leftCta: 'Explorar Seminuevos',
      rightEyebrow: 'VISIÓN AMÉRICA LATINA',
      rightTitle: 'Tecnología Asiática. Acceso Universal.',
      rightBody:
        'Nacida de la capacidad industrial e innovación asiática, JECA AUTO democratiza la tecnología automotriz—impulsando a distribuidores de América Latina a llevar mejores productos y servicios a cada mercado.',
      rightCta: 'Alianza B2B',
    },
    pillars: {
      sectionEyebrow: 'PORTAFOLIO B2B',
      sectionTitle: 'Tres Divisiones Estratégicas de Exportación',
      sectionSubtitle:
        'Operación integrada desde la manufactura asiática hacia los puertos de América Latina con transparencia técnica y soporte continuo.',
      exploreCta: 'Acceder a División',
      items: {
        usedCars: {
          index: '01.',
          title: 'Vehículos Seminuevos Certificados',
          subtitle:
            'Inspección independiente en 6 etapas, protección pre-embarque, fondo Goodwill del 2% para posventa e inventario sincronizado.',
          highlight: '6 Etapas de Garantía · Goodwill 2%',
        },
        autoParts: {
          index: '02.',
          title: 'Autopartes y Accesorios OEM',
          subtitle:
            'Selección técnica especializada directamente con fabricantes homologados para filtración, ignición, chasis, limpiaparabrisas y frenos.',
          highlight: 'Calidad Comprobada · Directo de Fábrica',
        },
        motorcycles: {
          index: '03.',
          title: 'División de Motocicletas',
          subtitle:
            'Adquisición multimarca en todas las categorías y suministro dedicado de repuestos para distribuidores y flotas.',
          highlight: 'Todas las Categorías · Repuestos Dedicados',
        },
      },
    },
    usedCars: {
      eyebrow: 'DIVISIÓN DE SEMINUEVOS',
      title: 'Inventario Certificado para Exportación',
      subtitle:
        'Cada vehículo supera auditoría técnica, preparación anticorrosiva de exportación y garantía posventa estructurada para distribuidores latinoamericanos.',
      chainTitle: 'Cadena de Entrega y Respaldo JECA',
      chainSteps: [
        {
          step: '01.',
          title: 'Inspección y Calificación Certificada',
          description: 'Todos los vehículos cuentan con evaluación profesional certificada y grado técnico oficial.',
        },
        {
          step: '02.',
          title: 'Inspección Final por Especialistas JECA',
          description: 'Inspectores técnicos de JECA realizan la validación presencial definitiva antes del envío.',
        },
        {
          step: '03.',
          title: 'Lavado Detallado y Anticorrosivo de Chasis',
          description: 'Limpieza profunda pre-exportación y tratamiento protector de bajos contra corrosión.',
        },
        {
          step: '04.',
          title: 'Kit de Protección Interior de 3 Piezas',
          description: 'Envoltura protectora de cabina en tres puntos aplicada antes del embarque marítimo.',
        },
        {
          step: '05.',
          title: 'Fondo Goodwill del 2% en Posventa',
          description:
            'Asignamos el 2% del monto total del pedido al Goodwill Fund para resolver reclamaciones conjuntamente.',
        },
        {
          step: '06.',
          title: 'Repuestos y Soporte Técnico Continuo',
          description: 'Suministro permanente de piezas de mantenimiento y respaldo técnico especializado.',
        },
      ],
      filters: {
        brand: 'Marca',
        model: 'Modelo',
        powertrain: 'Motorización',
        mileage: 'Kilometraje',
        year: 'Año',
        grade: 'Grado',
        searchPlaceholder: 'Buscar por modelo, VIN o matrícula...',
        all: 'Todos',
        mileageLt20: 'Hasta 20.000 km',
        mileage20to50: '20.000 – 50.000 km',
        mileageGt50: 'Más de 50.000 km',
        reset: 'Limpiar Filtros',
        countLabel: 'vehículos disponibles',
      },
      card: {
        year: 'Año',
        mileage: 'Kilometraje',
        fobPrice: 'Precio FOB (USD)',
        gradePrefix: 'Grado',
        inspectBtn: 'Reporte y Detalles',
        kmUnit: 'km',
        serialLabel: 'N.º Serie',
        mileagePending: 'Por confirmar',
        selectForOrder: 'Seleccionar',
        selectedForOrder: 'Seleccionado',
      },
      selectionBar: {
        selectedCountLabel: 'vehículo(s) seleccionado(s)',
        totalFobLabel: 'FOB Total Estimado',
        clearSelection: 'Vaciar carrito',
        openPreOrder: 'Revisar carrito y confirmar',
      },
      emptyState: {
        title: 'Sin resultados para los filtros',
        desc: 'Modifica los criterios seleccionados o limpia los filtros para ver todo el inventario.',
        resetBtn: 'Ver Todos los Vehículos',
      },
      modal: {
        title: 'Ficha Técnica y Reporte de Inspección',
        serialLabel: 'Número de Serie',
        vin: 'Número de Chasis (VIN)',
        plate: 'Matrícula',
        color: 'Color Exterior',
        powertrain: 'Motorización',
        assemblyDate: 'Fecha Estimada de Acopio',
        catalytic: 'Catalizador',
        exteriorCheck: 'Inspección Exterior e Interior',
        deduction: 'Ajuste Registrado (RMB)',
        drClass: 'Clasificación D/R',
        fobUsd: 'Precio de Liquidación FOB (USD)',
        chaboshiReport: 'Abrir Reporte Chaboshi',
        requestQuote: 'Solicitar Cotización FOB',
        selectForOrder: 'Agregar a la Pre-Orden',
        selectedForOrder: 'En la Pre-Orden',
        close: 'Cerrar',
      },
      fx: {
        liveLabel: 'Tipo de cambio en tiempo real',
        fallbackLabel: 'Tipo de cambio de referencia',
        refreshBtn: 'Actualizar tasa',
        roundingNote: 'Precios redondeados hacia arriba en múltiplos de 100 USD',
        dailyRefreshNote: 'Actualización diaria automática a las 18:00',
        refreshInventoryBtn: 'Actualizar lista',
      },
      preOrder: {
        title: 'Pre-Orden de Exportación B2B',
        subtitle: 'Revisa los vehículos seleccionados e ingresa tus datos de contacto y entrega para notificar automáticamente a JECA AUTO.',
        selectedVehicles: 'Vehículos Seleccionados',
        emptyNotice: 'Selecciona al menos un vehículo del inventario para generar la pre-orden.',
        removeVehicle: 'Quitar',
        contactName: 'Nombre de Contacto *',
        companyName: 'Empresa / Distribuidora',
        phone: 'Teléfono / WhatsApp *',
        email: 'Correo Corporativo *',
        country: 'País de Destino *',
        shippingAddress: 'Dirección de Entrega / Puerto de Destino *',
        notes: 'Notas Adicionales',
        totalFob: 'Total Estimado FOB (USD)',
        confirmBtn: 'Confirmar Pre-Orden y Enviar',
        sendingBtn: 'Enviando Pre-Orden...',
        successTitle: 'Pre-Orden Confirmada',
        successServerSent: 'Tu pre-orden ha sido registrada y enviada automáticamente a General@jecaauto.com.',
        successMailClient: 'Pre-orden registrada. Si tu cliente de correo no se abrió automáticamente, usa el botón inferior para completar el envío a General@jecaauto.com.',
        orderIdLabel: 'Código de Orden',
        openMailBtn: 'Abrir Cliente de Correo',
        copySummaryBtn: 'Copiar Resumen',
        copiedBtn: 'Copiado',
        closeBtn: 'Finalizar',
        errorMsg: 'Completa todos los campos obligatorios y mantén al menos 1 vehículo seleccionado.',
        countries: ['México', 'Guatemala', 'Costa Rica', 'Panamá', 'Honduras', 'El Salvador', 'Nicaragua', 'Belice', 'Colombia', 'Chile', 'Perú', 'Ecuador', 'Argentina', 'Brasil', 'Uruguay', 'República Dominicana', 'Otro'],
        landedSectionTitle: 'Estimación de Costo Post-Despacho Aduanero',
        destinationQuickLabel: 'País de Destino (Cálculo Aduanero)',
        fobSubtotalLabel: 'Subtotal FOB Vehículos',
        freightLabel: 'Flete Marítimo y Seguro Est. (CIF)',
        dutiesAndTaxesLabel: 'Arancel, Imp. por Cilindrada e IVA',
        portBrokerLabel: 'Despacho Aduanal y Gastos Portuarios',
        totalLandedLabel: 'Costo Total Post-Despacho Estimado',
        unitLandedPrefix: 'Post-Despacho Est.',
        landedDisclaimer: '* Estimación referencial basada en cilindrada, tren motriz y país de destino; los montos definitivos dependen de la valoración CIF aduanera y homologación local.',
        reportLinkLabel: 'Ver informe',
        pendingInspection: 'Inspección pendiente',
        tempVinNote: 'Ref. temp.',
      },
      models: {
        eyebrow: 'CATÁLOGO DE MODELOS SEMINUEVOS',
        title: 'Modelos de Referencia para Exportación',
        subtitle:
          'Selecciona una marca oficial arriba o filtra por tren motriz y rango de precio para consultar especificaciones, equipamiento clave y valores FOB de referencia.',
        brandBarLabel: 'Marcas Disponibles',
        allBrands: 'Todas las Marcas',
        allPowertrains: 'Todas',
        priceRangeLabel: 'Rango de Precio (FOB USD)',
        priceRanges: {
          all: 'Todos los Precios',
          under12k: 'Menos de $12.000',
          from12kTo20k: '$12.000 – $20.000',
          from20kTo35k: '$20.000 – $35.000',
          over35k: 'Más de $35.000',
        },
        modelSelectLabel: 'Modelo',
        allModels: 'Todos los Modelos',
        searchPlaceholder: 'Buscar por ID, marca, modelo o versión...',
        countLabel: 'modelos encontrados',
        refFobLabel: 'FOB Referencia',
        refYearLabel: 'Año Ref.',
        refMileageLabel: 'Kilometraje Ref.',
        viewDetailsBtn: 'Ver Detalles y Key Features',
        referencePriceNotice: 'Este precio es únicamente de referencia.',
        referencePriceNoteDetail:
          'Los precios FOB USD mostrados son referenciales para planificación de compra. La cotización definitiva varía según año exacto, kilometraje, grado de inspección y unidad disponible.',
        emptyTitle: 'Sin modelos para estos filtros',
        emptyDesc: 'Ajusta la marca, el tren motriz o el rango de precio para explorar el catálogo completo.',
        unitsAvailableLabel: 'en stock',
        cartShortcutLabel: 'Carrito de cotización',
        modal: {
          modelIdLabel: 'ID del Modelo',
          refFobUsdLabel: 'Precio FOB Referencia (USD)',
          refFobRmbLabel: 'Referencia FOB (RMB)',
          yearRangeLabel: 'Rango de Años',
          mileageRangeLabel: 'Rango de Kilometraje',
          powertrainLabel: 'Tren Motriz / Cilindrada',
          keyFeaturesTitle: 'Características Clave (Key Features)',
          summaryLabel: 'Resumen',
          comfortLabel: '1. Confort e Interior',
          performanceLabel: '2. Desempeño y Motorización',
          safetyTechLabel: '3. Seguridad y Tecnología',
          noFeaturesNotice: 'Los detalles técnicos de este modelo están en actualización.',
          availableUnitsTitle: 'Unidades Disponibles para Venta',
          availableUnitsLoading: 'Consultando unidades disponibles para este ID...',
          availableUnitsEmpty: 'Actualmente no hay unidades físicas listadas para este ID de modelo.',
          availableUnitsHint: 'En cuanto existan vehículos específicos vinculados a este ID, aparecerán aquí para añadirlos a tu carrito de cotización.',
          requestSourcingBtn: 'Solicitar Búsqueda / Cotización',
          selectUnitBtn: 'Añadir al carrito',
          selectedUnitBtn: 'En carrito',
          openPreOrderBtn: 'Carrito y confirmar',
          serialShort: 'Serie',
          vinShort: 'VIN',
          mileageShort: 'Km',
          colorShort: 'Color',
          fobShort: 'FOB',
          salesFobUsdLabel: 'Precio de Venta FOB (USD)',
          conditionLabel: 'Condición',
          reportLinkLabel: 'Ver informe de inspección',
          pendingInspection: 'Inspección pendiente',
          tempVinNote: 'Ref. temp.',
          allColorsLabel: 'Todos los colores',
          selectAllVisibleBtn: 'Seleccionar todas',
          clearVisibleBtn: 'Quitar selección',
          close: 'Cerrar',
        },
        specs: {
          viewSpecsLink: 'Ver Ficha Técnica Completa',
          backToOverview: 'Volver al Resumen',
          title: 'Ficha Técnica y Configuración',
          allCategories: 'Todas',
          loading: 'Cargando ficha técnica desde Google Drive...',
          error: 'No se pudo cargar la ficha técnica de este modelo.',
          retryBtn: 'Reintentar',
          verifiedAtLabel: 'Verificado',
          openSheetBtn: 'Abrir Hoja Original',
          refreshBtn: 'Actualizar',
        },
      },
    },
    autoParts: {
      eyebrow: 'AUTOPARTES Y ACCESORIOS',
      title: 'Ingeniería de Repuestos Directo de Fábrica',
      subtitle:
        'Abastecimiento B2B diseñado para distribuidores latinoamericanos con confiabilidad verificada en ruta.',
      sellingPoints: [
        {
          index: '01.',
          title: 'Selección Técnica Especializada',
          desc: 'Curaduría precisa de referencias adaptadas al parque vehicular de América Latina.',
        },
        {
          index: '02.',
          title: 'Calidad Comprobada en Mercado',
          desc: 'Componentes probados en condiciones exigentes y validados por importadores regionales.',
        },
        {
          index: '03.',
          title: 'Alianza Directa con Fabricantes',
          desc: 'Cooperación directa con plantas asiáticas líderes para garantizar precio y trazabilidad.',
        },
      ],
      filters: {
        categoryLabel: 'Categoría',
        gradeLabel: 'Nivel de Calidad',
        allCategories: 'Todas las Categorías',
        allGrades: 'Todos los Niveles',
        reset: 'Restablecer',
      },
      categories: {
        filters: { title: 'Sistemas de Filtración', subtitle: 'Filtros de aceite, aire, combustible y cabina' },
        ignition: { title: 'Sistema de Ignición', subtitle: 'Bujías de iridio y bobinas de encendido' },
        chassis: { title: 'Sistema de Chasis', subtitle: 'Brazos de control, rótulas y suspensión' },
        wipers: { title: 'Sistema Limpiaparabrisas', subtitle: 'Plumillas aerodinámicas de alto desempeño' },
        brakes: { title: 'Sistema de Frenos', subtitle: 'Discos ventilados, pastillas cerámicas y calipers' },
      },
      grades: {
        OEM: 'OEM Original',
        OES: 'OES Reforzado',
        Aftermarket: 'Aftermarket Pro',
      },
      emptySlotNote: 'Catálogo detallado en preparación — solicita listado OEM',
      requestCatalogBtn: 'Solicitar Lista OEM',
    },
    motorcycles: {
      eyebrow: 'DIVISIÓN DE MOTOCICLETAS',
      title: 'Compra Multimarca y Repuestos Dedicados',
      subtitle: 'Soluciones integrales de abastecimiento para importadores de motocicletas en América Latina.',
      sellingPoints: [
        {
          index: '01.',
          title: 'Adquisición Multimarca en Todas las Categorías',
          desc: 'Gestión integral de compra para modelos Street, Trail, Scooter, Cub y Cargo directamente desde fabricantes asiáticos en formato CBU o CKD.',
        },
        {
          index: '02.',
          title: 'Suministro Dedicado de Repuestos de Motocicleta',
          desc: 'Provisión exclusiva de conjuntos de motor, kits de arrastre, frenos, sistema eléctrico y carrocería consolidados por contenedor.',
        },
      ],
      configurator: {
        title: 'Configurar Solicitud de Suministro',
        subtitle: 'Elige tu categoría y modalidad logística para recibir cotización FOB.',
        segmentLabel: 'Categoría de Motocicleta',
        supplyModeLabel: 'Modalidad de Suministro',
        segments: ['Street / Urbana', 'Trail / Adventure', 'Scooter / Eléctrica', 'Cargo / Trabajo'],
        supplyModes: ['Unidades Completas (CBU)', 'Lote Desensamblado (CKD)', 'Contenedor de Repuestos'],
        cta: 'Solicitar Cotización de Motocicletas',
      },
    },
    inquiry: {
      title: 'Consulta Comercial B2B',
      subtitle: 'Nuestro equipo de exportación responderá con cotización FOB y logística.',
      nameLabel: 'Nombre Completo',
      companyLabel: 'Empresa / Distribuidora',
      countryLabel: 'País de Destino',
      emailLabel: 'Correo Corporativo',
      whatsappLabel: 'Teléfono / WhatsApp',
      subjectLabel: 'División / Producto de Interés',
      notesLabel: 'Comentarios (Volumen, Puerto)',
      submitBtn: 'Enviar Solicitud',
      directEmailBtn: 'Abrir Correo Electrónico',
      successTitle: 'Solicitud Registrada',
      successBody:
        'Hemos recibido tu solicitud comercial. Te contactaremos desde General@jecaauto.com o +86 133 7197 0280.',
      closeBtn: 'Finalizar',
      countries: ['México', 'Guatemala', 'Costa Rica', 'Panamá', 'Honduras', 'El Salvador', 'Nicaragua', 'Belice', 'Colombia', 'Chile', 'Perú', 'Ecuador', 'Argentina', 'Brasil', 'Uruguay', 'República Dominicana', 'Otro'],
    },
    footer: {
      tagline: 'Integración global de vehículos, autopartes y motocicletas con ingeniería asiática para América Latina.',
      contactHeading: 'Contacto Comercial',
      socialHeading: 'Redes Sociales',
      navigationHeading: 'Divisiones',
      languageHeading: 'Idioma',
      copyright: '© 2026 JECA AUTO. Todos los derechos reservados.',
    },
  },
  zh: {
    nav: {
      home: '首页',
      usedCars: '二手车业务',
      autoParts: '汽车零配件',
      motorcycles: '摩托车业务',
      cta: 'B2B 询价',
    },
    hero: {
      leftEyebrow: '全球整车与配件资源整合',
      leftTitle: '以严选品质，赋能全球卓越移动生活',
      leftBody:
        'JECA AUTO 专注于汽车整车及零配件供应链的资源整合与持续创新，以高标准选品与全流程品控体系，为全球商业伙伴与终端驾驶者缔造更高品质的汽车生活体验。',
      leftCta: '浏览二手车源',
      rightEyebrow: '拉美战略与技术平权',
      rightTitle: '依托亚洲制造创新，让好车与服务抵达每个角落',
      rightBody:
        'JECA AUTO 创立的初衷，是依托亚洲领先的生产制造与工程创新能力，打破地域壁垒，实现全球大众的技术与体验平权——协助拉美及世界各地的商家，将更优质的产品与服务带向每一个市场角落。',
      rightCta: '开启渠道合作',
    },
    pillars: {
      sectionEyebrow: '核心业务板块',
      sectionTitle: '三大出口核心事业部',
      sectionSubtitle:
        '深度链接亚洲优质制造资源与拉美区域经销商网络，提供透明车况、直采价格与稳健的售后保障。',
      exploreCta: '进入业务板块',
      items: {
        usedCars: {
          index: '01.',
          title: '二手车出口业务',
          subtitle:
            '六大标准出口交付链条、独立第三方评级、2% Goodwill Fund 售后保障基金，直连 Google Drive 实时车源表单。',
          highlight: '6 步交付链 · 2% 售后共担基金',
        },
        autoParts: {
          index: '02.',
          title: '汽车精品及零配件业务',
          subtitle:
            '专业选品团队直连源头制造工厂，涵盖滤清器、点火、底盘、雨刮与刹车等经市场严苛验证的核心品类。',
          highlight: '专业选品 · 制造商直供',
        },
        motorcycles: {
          index: '03.',
          title: '摩托车整车及配件业务',
          subtitle:
            '提供全品类摩托车一站式代购与出口配套，并专供高周转率摩托车核心零配件。',
          highlight: '全品类代购 · 摩托车配件专供',
        },
      },
    },
    usedCars: {
      eyebrow: '二手车出口业务',
      title: '严选认证车源与全链路交付',
      subtitle:
        '从权威第三方检测到装船防护与售后共担机制，为拉美合作伙伴提供可信赖的 FOB 出口车源。',
      chainTitle: 'JECA 车辆交付权益链条',
      chainSteps: [
        {
          step: '01.',
          title: '认证专业检测与评级',
          description: '所有二手车均经过认证的第三方专业检测并完成标准化车况评级。',
        },
        {
          step: '02.',
          title: 'JECA 专业验车人员终检',
          description: '发运前由 JECA 专业验车工程师进行二次实车复核与最终把关。',
        },
        {
          step: '03.',
          title: '精致洗车与底盘防锈处理',
          description: '出口整备阶段执行深度精洗及海运级底盘防锈保护涂层施工。',
        },
        {
          step: '04.',
          title: '上船前车内防护三件套包覆',
          description: '装船前严格完成方向盘、座椅及换挡区三件套无损防护包覆。',
        },
        {
          step: '05.',
          title: '2% Goodwill Fund 售后基金',
          description: '售后提供总订单额 2% 作为 Goodwill Fund，用于与经销商共同处理终端客户投诉。',
        },
        {
          step: '06.',
          title: '维修配件与技术支持',
          description: '持续提供二手车对应的原厂/适配维修配件供应与远程技术支持。',
        },
      ],
      filters: {
        brand: '品牌',
        model: '车型',
        powertrain: '动力模式',
        mileage: '里程数',
        year: '年份',
        grade: '车况等级',
        searchPlaceholder: '搜索车型、车架号 (VIN) 或车牌...',
        all: '全部',
        mileageLt20: '2 万公里以内',
        mileage20to50: '2 – 5 万公里',
        mileageGt50: '5 万公里以上',
        reset: '重置筛选',
        countLabel: '台在售车源',
      },
      card: {
        year: '年份',
        mileage: '表显里程',
        fobPrice: 'FOB 美元报价',
        gradePrefix: '等级',
        inspectBtn: '查看车况报告',
        kmUnit: 'km',
        serialLabel: '序列号',
        mileagePending: '待核实',
        selectForOrder: '加入预订单',
        selectedForOrder: '已加入预订单',
      },
      selectionBar: {
        selectedCountLabel: '台已选车辆',
        totalFobLabel: '预估 FOB 总价',
        clearSelection: '清空询价车',
        openPreOrder: '打开询价车并确认',
      },
      emptyState: {
        title: '暂无符合条件的车辆',
        desc: '请尝试放宽筛选条件或重置筛选器，查看全部可用出口车源。',
        resetBtn: '查看全部车辆',
      },
      modal: {
        title: '车辆出口档案与检测详情',
        serialLabel: '车辆序列号',
        vin: '车架号 (VIN)',
        plate: '原车牌号',
        color: '车身颜色',
        powertrain: '动力模式',
        assemblyDate: '预计集结日期',
        catalytic: '三元催化器检查',
        exteriorCheck: '外观内饰检查结果',
        deduction: '减值结清记录 (RMB)',
        drClass: 'D/R 级分类',
        fobUsd: '客户结算价格 (FOB USD)',
        chaboshiReport: '查看查博士检测报告',
        requestQuote: '立即申请该车 FOB 报价',
        selectForOrder: '加入预订单',
        selectedForOrder: '已加入预订单',
        close: '关闭',
      },
      fx: {
        liveLabel: '实时汇率',
        fallbackLabel: '参考汇率',
        refreshBtn: '刷新汇率',
        roundingNote: '已按实时汇率换算美元并向上以 100 取整',
        dailyRefreshNote: '每日 18:00 自动刷新车源清单',
        refreshInventoryBtn: '立即刷新清单',
      },
      preOrder: {
        title: '二手车批量预订单确认',
        subtitle: '确认您选择的出口车辆清单并填写收货及联系信息，提交后系统将自动发送预订单邮件至 General@jecaauto.com。',
        selectedVehicles: '已选车辆清单',
        emptyNotice: '请至少选择一台二手车后再提交预订单。',
        removeVehicle: '移除',
        contactName: '联系人姓名 *',
        companyName: '公司 / 经销机构名称',
        phone: '联系电话 / WhatsApp *',
        email: '联系邮箱 *',
        country: '目的国家 / 地区 *',
        shippingAddress: '收货地址 / 目的港信息 *',
        notes: '补充备注（清关要求、船期等）',
        totalFob: 'FOB 美元合计金额',
        confirmBtn: '确认预订单并发送邮件',
        sendingBtn: '正在提交预订单...',
        successTitle: '预订单已确认提交',
        successServerSent: '您的预订单已生成并自动发送至 General@jecaauto.com，我们的团队将尽快与您对接后续交付流程。',
        successMailClient: '预订单已生成！如浏览器未自动唤起邮件客户端，请点击下方按钮发送至 General@jecaauto.com 或复制订单摘要。',
        orderIdLabel: '预订单编号',
        openMailBtn: '打开邮件客户端发送',
        copySummaryBtn: '复制订单摘要',
        copiedBtn: '已复制',
        closeBtn: '完成',
        errorMsg: '请完整填写必填联系及收货地址信息，并确保至少保留一台车辆。',
        countries: ['墨西哥 (México)', '危地马拉 (Guatemala)', '哥斯达黎加 (Costa Rica)', '巴拿马 (Panamá)', '洪都拉斯 (Honduras)', '萨尔瓦多 (El Salvador)', '尼加拉瓜 (Nicaragua)', '伯利兹 (Belice)', '巴西 (Brasil)', '智利 (Chile)', '哥伦比亚 (Colombia)', '秘鲁 (Perú)', '阿根廷 (Argentina)', '厄瓜多尔 (Ecuador)', '乌拉圭 (Uruguay)', '多米尼加 (Rep. Dominicana)', '其他拉美及中美洲国家'],
        landedSectionTitle: '清关后落地成本估算',
        destinationQuickLabel: '选择目的国（实时估算清关成本）',
        fobSubtotalLabel: '车辆 FOB 总价小计',
        freightLabel: '预估海运费及保险 (CIF)',
        dutiesAndTaxesLabel: '预估进口关税、排量消费税及增值税',
        portBrokerLabel: '目的港清关代理与港杂费',
        totalLandedLabel: '预估清关后总落地成本',
        unitLandedPrefix: '清关后预估',
        landedDisclaimer: '* 以上基于车辆排量、动力形式（燃油/插混/混动/纯电）与目的国现行税率估算；实际税费以目的港海关核定完税价格及当地认证为准。',
        reportLinkLabel: '查看检测报告',
        pendingInspection: '待检测',
        tempVinNote: '临时参考码',
      },
      models: {
        eyebrow: '二手车车型参考库',
        title: '出口热门车型展示与采购参考',
        subtitle:
          '点击上方品牌官方 Logo 快速切换对应车型，或通过动力总成与价格区间筛选，查看核心亮点配置（Key Features）与参考价格。',
        brandBarLabel: '选择品牌',
        allBrands: '全部品牌',
        allPowertrains: '全部动总',
        priceRangeLabel: '价格区间 (FOB USD)',
        priceRanges: {
          all: '全部价格',
          under12k: '$12,000 以下',
          from12kTo20k: '$12,000 – $20,000',
          from20kTo35k: '$20,000 – $35,000',
          over35k: '$35,000 以上',
        },
        modelSelectLabel: '车型',
        allModels: '全部车型',
        searchPlaceholder: '搜索车型 ID、品牌、车型或版型...',
        countLabel: '款参考车型',
        refFobLabel: '参考 FOB 价',
        refYearLabel: '参考车龄',
        refMileageLabel: '参考里程',
        viewDetailsBtn: '查看详情与核心亮点',
        referencePriceNotice: '此价格为参照价',
        referencePriceNoteDetail:
          '页面展示之 FOB 美元与人民币价格均为采购需求参照价，实际成交价将根据具体车源的年份、表显里程、第三方检测评级及船期核算。',
        emptyTitle: '暂无符合条件的车型',
        emptyDesc: '请调整品牌、动力总成或价格区间筛选条件，查看全部参考车型。',
        unitsAvailableLabel: '台可售',
        cartShortcutLabel: '询价车',
        modal: {
          modelIdLabel: '车型 ID',
          refFobUsdLabel: '参考 FOB 价格 (USD)',
          refFobRmbLabel: '参考 FOB 价格 (RMB)',
          yearRangeLabel: '参考年份区间',
          mileageRangeLabel: '参考里程区间',
          powertrainLabel: '动力总成 / 排量',
          keyFeaturesTitle: '车型核心亮点 (Key Features)',
          summaryLabel: '车型简介',
          comfortLabel: '1. 舒适性配置',
          performanceLabel: '2. 动力性能',
          safetyTechLabel: '3. 安全与科技配置',
          noFeaturesNotice: '该车型核心配置亮点正在整理更新中。',
          availableUnitsTitle: '在售具体车源',
          availableUnitsLoading: '正在查询该车型对应的可售车辆...',
          availableUnitsEmpty: '当前该车型暂无已上架的具体可售实车。',
          availableUnitsHint: '后续有具体可售车源接入时，将自动按车型编码归类展示，支持多选加入询价车并确认询价。',
          requestSourcingBtn: '提交该车型代采 / 报价需求',
          selectUnitBtn: '加入询价车',
          selectedUnitBtn: '已加入',
          openPreOrderBtn: '前往询价车确认',
          serialShort: '编号',
          vinShort: 'VIN',
          mileageShort: '里程',
          colorShort: '颜色',
          fobShort: 'FOB',
          salesFobUsdLabel: '销售价 FOB (USD)',
          conditionLabel: '车况',
          reportLinkLabel: '查看检测报告',
          pendingInspection: '待检测',
          tempVinNote: '临时参考码',
          allColorsLabel: '全部颜色',
          selectAllVisibleBtn: '全选当前',
          clearVisibleBtn: '取消当前',
          close: '关闭',
        },
        specs: {
          viewSpecsLink: '查看具体配置表',
          backToOverview: '返回车型详情',
          title: '车型完整参数配置表',
          allCategories: '全部分类',
          loading: '正在从车型文件夹读取配置表...',
          error: '暂无法读取该车型的在线配置表。',
          retryBtn: '重试',
          verifiedAtLabel: '核查时间',
          openSheetBtn: '打开原始表格',
          refreshBtn: '刷新',
        },
      },
    },
    autoParts: {
      eyebrow: '汽车零配件及周边产品',
      title: '源头直供 · 专业级汽车零配件体系',
      subtitle: '立足拉美复杂路况与高周转售后需求，精选经市场检验的高可靠性核心易损件与底盘件。',
      sellingPoints: [
        {
          index: '01.',
          title: '专业选品',
          desc: '聚焦拉美主流保有车型高频需求，建立精准 SKU 选品标准。',
        },
        {
          index: '02.',
          title: '经市场验证的品质',
          desc: '所有供应品类均通过多国终端市场实车长期验证，返修率严控。',
        },
        {
          index: '03.',
          title: '制造商直接合作',
          desc: '与头部 OEM/OES 制造商建立直采合作，保障稳定产能与透明成本。',
        },
      ],
      filters: {
        categoryLabel: '品类筛选',
        gradeLabel: '品质等级',
        allCategories: '全部品类',
        allGrades: '全部等级',
        reset: '重置筛选',
      },
      categories: {
        filters: { title: '滤清器系统', subtitle: '机油滤、空气滤、燃油滤及空调滤清器' },
        ignition: { title: '点火系统', subtitle: '铱金火花塞、高效点火线圈及高压线束' },
        chassis: { title: '底盘系统', subtitle: '控制臂、球头、平衡杆拉杆及减震器' },
        wipers: { title: '雨刮系统', subtitle: '无骨空气动力学雨刮片及连动组件' },
        brakes: { title: '刹车系统', subtitle: '通风刹车盘、陶瓷刹车片及制动卡钳' },
      },
      grades: {
        OEM: '原厂配套级 (OEM)',
        OES: '严选强化级 (OES)',
        Aftermarket: '专业售后级 (Aftermarket)',
      },
      emptySlotNote: '具体产品明细与清单敬请期待 — 可联系获取专项报价表',
      requestCatalogBtn: '索取品类清单',
    },
    motorcycles: {
      eyebrow: '摩托车业务部',
      title: '全品类摩托车代购与配件专供',
      subtitle: '面向拉美摩托车经销商、车队与售后渠道的一站式整车集采与零配件出海方案。',
      sellingPoints: [
        {
          index: '01.',
          title: '全品类摩托车代购',
          desc: '覆盖跨骑街车、拉力探险、踏板车、弯梁及商用载货车型，支持 CBU 整车或 CKD 散件灵活代采与出口通关。',
        },
        {
          index: '02.',
          title: '摩托车配件专供',
          desc: '稳定供应发动机总成、链条齿盘传动组、刹车片、全车线束及外观覆盖件，支持整柜拼箱持续补货。',
        },
      ],
      configurator: {
        title: '定制摩托车采购需求',
        subtitle: '选择您的目标车型分类与交付模式，获取最新 FOB 出口方案。',
        segmentLabel: '目标车型分类',
        supplyModeLabel: '交付与供货模式',
        segments: ['城市街车 (Street)', '全地形拉力 (Trail / Adventure)', '都市踏板 / 电摩', '商用载货 (Cargo)'],
        supplyModes: ['整车出口 (CBU)', '散件组装 (CKD)', '摩托车配件专供整柜'],
        cta: '获取摩托车出口报价',
      },
    },
    inquiry: {
      title: 'B2B 商务合作与报价申请',
      subtitle: '提交您的采购需求，我们的拉美出口团队将尽快提供 FOB 报价与船期安排。',
      nameLabel: '联系人姓名',
      companyLabel: '公司 / 经销机构名称',
      countryLabel: '目的国 / 地区',
      emailLabel: '企业邮箱',
      whatsappLabel: '联系电话 / WhatsApp',
      subjectLabel: '咨询业务 / 意向产品',
      notesLabel: '补充需求（采购数量、目的港等）',
      submitBtn: '提交商务询盘',
      directEmailBtn: '直接发送邮件',
      successTitle: '询盘信息已生成',
      successBody:
        '感谢您的合作意向。您也可以直接通过 General@jecaauto.com 或电话/WhatsApp +86 133 7197 0280 与我们取得联系。',
      closeBtn: '完成',
      countries: ['墨西哥 (México)', '危地马拉 (Guatemala)', '哥斯达黎加 (Costa Rica)', '巴拿马 (Panamá)', '洪都拉斯 (Honduras)', '萨尔瓦多 (El Salvador)', '尼加拉瓜 (Nicaragua)', '伯利兹 (Belice)', '巴西 (Brasil)', '智利 (Chile)', '哥伦比亚 (Colombia)', '秘鲁 (Perú)', '阿根廷 (Argentina)', '厄瓜多尔 (Ecuador)', '乌拉圭 (Uruguay)', '多米尼加 (Rep. Dominicana)', '其他拉美及中美洲国家'],
    },
    footer: {
      tagline: '立足亚洲智造与供应链整合，为拉美及全球汽车经销商提供高品质整车、零配件与摩托车服务。',
      contactHeading: '商务联系',
      socialHeading: '社交媒体',
      navigationHeading: '核心业务',
      languageHeading: '语言切换',
      copyright: '© 2026 JECA AUTO. 版权所有。',
    },
  },
  en: {
    nav: {
      home: 'Home',
      usedCars: 'Used Cars',
      autoParts: 'Auto Parts',
      motorcycles: 'Motorcycles',
      cta: 'B2B Quote',
    },
    hero: {
      leftEyebrow: 'GLOBAL AUTOMOTIVE INTEGRATION',
      leftTitle: 'Precision Mobility for Global Dealers',
      leftBody:
        'JECA AUTO integrates global vehicle and spare parts supply chains, elevating mobility standards and delivering certified automotive quality to partners worldwide.',
      leftCta: 'Explore Used Cars',
      rightEyebrow: 'LATIN AMERICA VISION',
      rightTitle: 'Asian Manufacturing. Universal Access.',
      rightBody:
        'Founded on Asia’s manufacturing strength and engineering innovation, JECA AUTO brings technology and mobility equity to everyday drivers—empowering distributors across Latin America to deliver superior products everywhere.',
      rightCta: 'Partner With Us',
    },
    pillars: {
      sectionEyebrow: 'B2B DIVISIONS',
      sectionTitle: 'Three Integrated Export Pillars',
      sectionSubtitle:
        'Connecting Asian automotive manufacturing directly with Latin American dealerships through transparent grading and reliable logistics.',
      exploreCta: 'Open Division',
      items: {
        usedCars: {
          index: '01.',
          title: 'Certified Used Vehicles',
          subtitle:
            '6-step export delivery chain, certified independent grading, 2% Goodwill Fund after-sales protection, and live Drive inventory sync.',
          highlight: '6-Step Chain · 2% Goodwill Fund',
        },
        autoParts: {
          index: '02.',
          title: 'Auto Parts & Accessories',
          subtitle:
            'Expert curation directly with OEM manufacturers across filtration, ignition, chassis, wiper, and braking systems.',
          highlight: 'Market-Proven · Factory Direct',
        },
        motorcycles: {
          index: '03.',
          title: 'Motorcycle Division',
          subtitle:
            'Full-category motorcycle sourcing and dedicated aftermarket spare parts supply for regional dealers and fleet operators.',
          highlight: 'All Categories · Dedicated Parts',
        },
      },
    },
    usedCars: {
      eyebrow: 'USED VEHICLES DIVISION',
      title: 'Export-Ready Certified Inventory',
      subtitle:
        'Every vehicle undergoes dual inspection, anti-corrosion pre-shipment prep, and structured after-sales coverage for Latin American dealers.',
      chainTitle: 'JECA Vehicle Delivery & Protection Chain',
      chainSteps: [
        {
          step: '01.',
          title: 'Certified Inspection & Grading',
          description: 'Every used vehicle is professionally inspected and rated by certified independent auditors.',
        },
        {
          step: '02.',
          title: 'Final JECA Specialist Inspection',
          description: 'JECA’s in-house vehicle engineers perform a final physical verification prior to dispatch.',
        },
        {
          step: '03.',
          title: 'Precision Wash & Chassis Anti-Rust',
          description: 'Full pre-export detailing paired with protective underbody anti-corrosion treatment.',
        },
        {
          step: '04.',
          title: '3-Piece Interior Protection Wrap',
          description: 'Protective cabin covers fitted across steering wheel, seats, and trim prior to vessel loading.',
        },
        {
          step: '05.',
          title: '2% After-Sales Goodwill Fund',
          description: 'We allocate 2% of total order value into a dedicated Goodwill Fund to resolve customer claims jointly.',
        },
        {
          step: '06.',
          title: 'Spare Parts & Technical Support',
          description: 'Continuous supply of compatible repair parts and ongoing technical assistance.',
        },
      ],
      filters: {
        brand: 'Brand',
        model: 'Model',
        powertrain: 'Powertrain',
        mileage: 'Mileage',
        year: 'Year',
        grade: 'Grade',
        searchPlaceholder: 'Search model, VIN, or plate...',
        all: 'All',
        mileageLt20: 'Under 20,000 km',
        mileage20to50: '20,000 – 50,000 km',
        mileageGt50: 'Over 50,000 km',
        reset: 'Reset Filters',
        countLabel: 'vehicles available',
      },
      card: {
        year: 'Year',
        mileage: 'Mileage',
        fobPrice: 'FOB Price (USD)',
        gradePrefix: 'Grade',
        inspectBtn: 'Report & Details',
        kmUnit: 'km',
        serialLabel: 'Serial',
        mileagePending: 'TBD',
        selectForOrder: 'Select',
        selectedForOrder: 'Selected',
      },
      selectionBar: {
        selectedCountLabel: 'vehicle(s) selected',
        totalFobLabel: 'Estimated FOB Total',
        clearSelection: 'Clear cart',
        openPreOrder: 'Review Cart & Confirm',
      },
      emptyState: {
        title: 'No matching vehicles',
        desc: 'Adjust your filter criteria or clear active filters to view all export inventory.',
        resetBtn: 'Show All Vehicles',
      },
      modal: {
        title: 'Vehicle Specification & Inspection Report',
        serialLabel: 'Serial Number',
        vin: 'VIN / Chassis',
        plate: 'Plate ID',
        color: 'Exterior Color',
        powertrain: 'Powertrain',
        assemblyDate: 'Target Assembly Date',
        catalytic: 'Catalytic Converter',
        exteriorCheck: 'Exterior & Interior Inspection',
        deduction: 'Recorded Deduction (RMB)',
        drClass: 'D/R Classification',
        fobUsd: 'FOB Settlement Price (USD)',
        chaboshiReport: 'Open Chaboshi Inspection Report',
        requestQuote: 'Request FOB Quote',
        selectForOrder: 'Add to Pre-Order',
        selectedForOrder: 'Added to Pre-Order',
        close: 'Close',
      },
      fx: {
        liveLabel: 'Live FX rate',
        fallbackLabel: 'Reference FX rate',
        refreshBtn: 'Refresh rate',
        roundingNote: 'Rounded up to the nearest $100 USD',
        dailyRefreshNote: 'Inventory auto-refreshes daily at 18:00',
        refreshInventoryBtn: 'Refresh list',
      },
      preOrder: {
        title: 'B2B Multi-Vehicle Pre-Order',
        subtitle: 'Verify your selected vehicles and submit contact and shipping details to dispatch an order email to General@jecaauto.com.',
        selectedVehicles: 'Selected Vehicles',
        emptyNotice: 'Please select at least one vehicle from inventory to place a pre-order.',
        removeVehicle: 'Remove',
        contactName: 'Contact Name *',
        companyName: 'Company / Dealership',
        phone: 'Phone / WhatsApp *',
        email: 'Business Email *',
        country: 'Destination Country *',
        shippingAddress: 'Shipping Address / Destination Port *',
        notes: 'Additional Notes',
        totalFob: 'Total Estimated FOB (USD)',
        confirmBtn: 'Confirm Pre-Order & Send Email',
        sendingBtn: 'Dispatching Pre-Order...',
        successTitle: 'Pre-Order Confirmed',
        successServerSent: 'Your pre-order has been logged and automatically emailed to General@jecaauto.com.',
        successMailClient: 'Pre-order logged. If your email app did not launch automatically, use the button below to send directly to General@jecaauto.com.',
        orderIdLabel: 'Order Reference',
        openMailBtn: 'Open Email Client',
        copySummaryBtn: 'Copy Order Summary',
        copiedBtn: 'Copied',
        closeBtn: 'Done',
        errorMsg: 'Please fill in all required contact and shipping fields with at least 1 vehicle selected.',
        countries: ['Mexico', 'Guatemala', 'Costa Rica', 'Panama', 'Honduras', 'El Salvador', 'Nicaragua', 'Belize', 'Brazil', 'Chile', 'Colombia', 'Peru', 'Argentina', 'Ecuador', 'Uruguay', 'Dominican Republic', 'Other'],
        landedSectionTitle: 'Estimated Post-Clearance Landed Cost',
        destinationQuickLabel: 'Destination Country (Customs Estimate)',
        fobSubtotalLabel: 'Vehicles FOB Subtotal',
        freightLabel: 'Est. Ocean Freight & Insurance (CIF)',
        dutiesAndTaxesLabel: 'Est. Import Duty, Displacement Tax & VAT',
        portBrokerLabel: 'Customs Brokerage & Port Handling',
        totalLandedLabel: 'Total Estimated Landed Cost',
        unitLandedPrefix: 'Est. Landed',
        landedDisclaimer: '* Reference estimate calculated by displacement, powertrain, and country rules; final duties depend on local customs CIF valuation and homologation.',
        reportLinkLabel: 'View report',
        pendingInspection: 'Pending inspection',
        tempVinNote: 'Temp Ref.',
      },
      models: {
        eyebrow: 'USED VEHICLE MODEL CATALOG',
        title: 'Reference Models for Export',
        subtitle:
          'Select an official brand above or filter by powertrain and price range to inspect key features, mileage ranges, and reference FOB pricing.',
        brandBarLabel: 'Brands',
        allBrands: 'All Brands',
        allPowertrains: 'All',
        priceRangeLabel: 'Price Range (FOB USD)',
        priceRanges: {
          all: 'All Prices',
          under12k: 'Under $12,000',
          from12kTo20k: '$12,000 – $20,000',
          from20kTo35k: '$20,000 – $35,000',
          over35k: 'Over $35,000',
        },
        modelSelectLabel: 'Model',
        allModels: 'All Models',
        searchPlaceholder: 'Search model ID, brand, model, or trim...',
        countLabel: 'reference models',
        refFobLabel: 'Ref. FOB',
        refYearLabel: 'Year Range',
        refMileageLabel: 'Mileage Range',
        viewDetailsBtn: 'View Details & Key Features',
        referencePriceNotice: 'Prices shown are for reference only.',
        referencePriceNoteDetail:
          'Displayed FOB USD prices are reference estimates for sourcing planning. Final quotes vary by exact model year, mileage, inspection grade, and available unit.',
        emptyTitle: 'No matching models',
        emptyDesc: 'Adjust your brand, powertrain, or price range filters to view all reference models.',
        unitsAvailableLabel: 'in stock',
        cartShortcutLabel: 'Inquiry Cart',
        modal: {
          modelIdLabel: 'Model ID',
          refFobUsdLabel: 'Reference FOB Price (USD)',
          refFobRmbLabel: 'Reference FOB (RMB)',
          yearRangeLabel: 'Year Range',
          mileageRangeLabel: 'Mileage Range',
          powertrainLabel: 'Powertrain / Disp.',
          keyFeaturesTitle: 'Key Features',
          summaryLabel: 'Overview',
          comfortLabel: '1. Comfort & Interior',
          performanceLabel: '2. Powertrain & Performance',
          safetyTechLabel: '3. Safety & Technology',
          noFeaturesNotice: 'Detailed key features for this model are being updated.',
          availableUnitsTitle: 'Available Units for Sale',
          availableUnitsLoading: 'Checking available units for this Model ID...',
          availableUnitsEmpty: 'No specific sellable units are currently listed for this Model ID.',
          availableUnitsHint: 'Once physical inventory units linked to this Model ID are added, they will appear here to add directly to your inquiry cart.',
          requestSourcingBtn: 'Request Sourcing / Quote',
          selectUnitBtn: 'Add to Cart',
          selectedUnitBtn: 'In Cart',
          openPreOrderBtn: 'Cart & Confirm Inquiry',
          serialShort: 'Unit',
          vinShort: 'VIN',
          mileageShort: 'Mileage',
          colorShort: 'Color',
          fobShort: 'FOB',
          salesFobUsdLabel: 'Sales FOB (USD)',
          conditionLabel: 'Condition',
          reportLinkLabel: 'Inspection Report',
          pendingInspection: 'Pending inspection',
          tempVinNote: 'Temp Ref.',
          allColorsLabel: 'All colors',
          selectAllVisibleBtn: 'Select all',
          clearVisibleBtn: 'Clear visible',
          close: 'Close',
        },
        specs: {
          viewSpecsLink: 'View Full Spec Sheet',
          backToOverview: 'Back to Overview',
          title: 'Full Specification Sheet',
          allCategories: 'All',
          loading: 'Loading specification sheet from Drive...',
          error: 'Unable to load the specification sheet for this model.',
          retryBtn: 'Retry',
          verifiedAtLabel: 'Verified',
          openSheetBtn: 'Open Source Sheet',
          refreshBtn: 'Refresh',
        },
      },
    },
    autoParts: {
      eyebrow: 'AUTO PARTS & ACCESSORIES',
      title: 'Factory-Direct Engineering Supply',
      subtitle:
        'Structured B2B spare parts supply for Latin American distributors focused on durability and direct factory pricing.',
      sellingPoints: [
        {
          index: '01.',
          title: 'Expert Curation',
          desc: 'Targeted SKU selection engineered for high-demand Latin American vehicle fleets.',
        },
        {
          index: '02.',
          title: 'Market-Proven Quality',
          desc: 'Components validated under demanding road conditions across regional distributors.',
        },
        {
          index: '03.',
          title: 'Direct Manufacturer Partnership',
          desc: 'Direct sourcing from certified Asian factories for consistent quality and competitive margin.',
        },
      ],
      filters: {
        categoryLabel: 'Category',
        gradeLabel: 'Quality Tier',
        allCategories: 'All Categories',
        allGrades: 'All Tiers',
        reset: 'Reset',
      },
      categories: {
        filters: { title: 'Filtration Systems', subtitle: 'Oil, air, fuel, and cabin filters' },
        ignition: { title: 'Ignition Systems', subtitle: 'Iridium spark plugs & ignition coils' },
        chassis: { title: 'Chassis Systems', subtitle: 'Control arms, ball joints & suspension' },
        wipers: { title: 'Wiper Systems', subtitle: 'Aerodynamic flat blades & assemblies' },
        brakes: { title: 'Brake Systems', subtitle: 'Ventilated rotors, ceramic pads & calipers' },
      },
      grades: {
        OEM: 'OEM Original',
        OES: 'OES Heavy-Duty',
        Aftermarket: 'Aftermarket Pro',
      },
      emptySlotNote: 'Detailed SKU catalog coming soon — request OEM spec sheet',
      requestCatalogBtn: 'Request OEM Sheet',
    },
    motorcycles: {
      eyebrow: 'MOTORCYCLE DIVISION',
      title: 'Full-Category Sourcing & Dedicated Parts',
      subtitle:
        'End-to-end two-wheeler procurement and container spare parts supply for Latin American distributors.',
      sellingPoints: [
        {
          index: '01.',
          title: 'Full-Category Motorcycle Sourcing',
          desc: 'Centralized procurement across Street, Trail/Adventure, Scooter, Cub, and Cargo motorcycles directly from leading Asian manufacturers in CBU or CKD configurations.',
        },
        {
          index: '02.',
          title: 'Dedicated Motorcycle Parts Supply',
          desc: 'Reliable container-level supply of engine assemblies, drive kits, brake systems, wiring harnesses, and body panels.',
        },
      ],
      configurator: {
        title: 'Configure Sourcing Request',
        subtitle: 'Select your target segment and supply mode for an updated FOB quotation.',
        segmentLabel: 'Motorcycle Segment',
        supplyModeLabel: 'Supply Configuration',
        segments: ['Street / Commuter', 'Trail / Adventure', 'Scooter / Electric', 'Cargo / Utility'],
        supplyModes: ['Complete Units (CBU)', 'Knocked Down (CKD)', 'Dedicated Parts Container'],
        cta: 'Request Motorcycle Quote',
      },
    },
    inquiry: {
      title: 'B2B Trade Inquiry',
      subtitle: 'Our export desk will respond with FOB pricing and vessel schedule.',
      nameLabel: 'Full Name',
      companyLabel: 'Company / Dealership',
      countryLabel: 'Destination Country',
      emailLabel: 'Business Email',
      whatsappLabel: 'Phone / WhatsApp',
      subjectLabel: 'Division / Item of Interest',
      notesLabel: 'Notes (Volume, Destination Port)',
      submitBtn: 'Submit Inquiry',
      directEmailBtn: 'Open Email Client',
      successTitle: 'Inquiry Prepared',
      successBody:
        'Thank you. You can also reach our export team directly at General@jecaauto.com or +86 133 7197 0280.',
      closeBtn: 'Done',
      countries: ['Mexico', 'Guatemala', 'Costa Rica', 'Panama', 'Honduras', 'El Salvador', 'Nicaragua', 'Belize', 'Brazil', 'Chile', 'Colombia', 'Peru', 'Argentina', 'Ecuador', 'Uruguay', 'Dominican Republic', 'Other'],
    },
    footer: {
      tagline: 'Integrating Asian automotive manufacturing with Latin American dealership networks.',
      contactHeading: 'Trade Contact',
      socialHeading: 'Social Channels',
      navigationHeading: 'Divisions',
      languageHeading: 'Language',
      copyright: '© 2026 JECA AUTO. All rights reserved.',
    },
  },
};
