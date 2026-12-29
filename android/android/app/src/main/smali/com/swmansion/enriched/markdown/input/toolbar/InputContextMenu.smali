.class public final Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$Companion;,
        Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$WhenMappings;
    }
.end annotation


# static fields
.field private static final CUSTOM_MENU_GROUP_ID:I = 0x7d0

.field public static final Companion:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$Companion;

.field private static final FORMAT_ITEMS:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Li12;",
            ">;"
        }
    .end annotation
.end field

.field private static final FORMAT_MENU_GROUP_ID:I = 0x3e8

.field private static final MENU_COPY_MARKDOWN_ID:I = 0x3ea

.field private static final MENU_CUSTOM_BASE:I = 0x7d1

.field private static final MENU_FORMAT_ID:I = 0x3e9

.field private static final MENU_FORMAT_ITEM_BASE:I = 0x44c


# instance fields
.field private customItemTexts:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

.field private selectionMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

.field private final view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method static constructor <clinit>()V
    .locals 9

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->Companion:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$Companion;

    .line 8
    .line 9
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 10
    .line 11
    new-instance v1, Lp2;

    .line 12
    .line 13
    const/16 v2, 0x1a

    .line 14
    .line 15
    invoke-direct {v1, v2}, Lp2;-><init>(B)V

    .line 16
    .line 17
    .line 18
    new-instance v3, Li12;

    .line 19
    .line 20
    invoke-direct {v3, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 24
    .line 25
    new-instance v1, Lp2;

    .line 26
    .line 27
    const/16 v2, 0x1b

    .line 28
    .line 29
    invoke-direct {v1, v2}, Lp2;-><init>(B)V

    .line 30
    .line 31
    .line 32
    new-instance v4, Li12;

    .line 33
    .line 34
    invoke-direct {v4, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 38
    .line 39
    new-instance v1, Lp2;

    .line 40
    .line 41
    const/16 v2, 0x1c

    .line 42
    .line 43
    invoke-direct {v1, v2}, Lp2;-><init>(B)V

    .line 44
    .line 45
    .line 46
    new-instance v5, Li12;

    .line 47
    .line 48
    invoke-direct {v5, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 52
    .line 53
    new-instance v1, Lp2;

    .line 54
    .line 55
    const/16 v2, 0x1d

    .line 56
    .line 57
    invoke-direct {v1, v2}, Lp2;-><init>(B)V

    .line 58
    .line 59
    .line 60
    new-instance v6, Li12;

    .line 61
    .line 62
    invoke-direct {v6, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 66
    .line 67
    new-instance v1, Lcf1;

    .line 68
    .line 69
    const/4 v2, 0x0

    .line 70
    invoke-direct {v1, v2}, Lcf1;-><init>(B)V

    .line 71
    .line 72
    .line 73
    new-instance v7, Li12;

    .line 74
    .line 75
    invoke-direct {v7, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 79
    .line 80
    new-instance v1, Lcf1;

    .line 81
    .line 82
    const/4 v2, 0x1

    .line 83
    invoke-direct {v1, v2}, Lcf1;-><init>(B)V

    .line 84
    .line 85
    .line 86
    new-instance v8, Li12;

    .line 87
    .line 88
    invoke-direct {v8, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    filled-new-array/range {v3 .. v8}, [Li12;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    sput-object v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->FORMAT_ITEMS:Ljava/util/List;

    .line 100
    .line 101
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    move-object/from16 v1, p1

    .line 10
    .line 11
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 12
    .line 13
    sget-object v1, Lvk0;->W:Lvk0;

    .line 14
    .line 15
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->customItemTexts:Ljava/util/List;

    .line 16
    .line 17
    new-instance v2, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 18
    .line 19
    const/16 v7, 0xf

    .line 20
    .line 21
    const/4 v8, 0x0

    .line 22
    const/4 v3, 0x0

    .line 23
    const/4 v4, 0x0

    .line 24
    const/4 v5, 0x0

    .line 25
    const/4 v6, 0x0

    .line 26
    invoke-direct/range {v2 .. v8}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 27
    .line 28
    .line 29
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 30
    .line 31
    new-instance v3, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 32
    .line 33
    const/16 v16, 0xfff

    .line 34
    .line 35
    const/16 v17, 0x0

    .line 36
    .line 37
    const/4 v4, 0x0

    .line 38
    const/4 v5, 0x0

    .line 39
    const/4 v6, 0x0

    .line 40
    const/4 v7, 0x0

    .line 41
    const/4 v8, 0x0

    .line 42
    const/4 v9, 0x0

    .line 43
    const/4 v10, 0x0

    .line 44
    const/4 v11, 0x0

    .line 45
    const/4 v12, 0x0

    .line 46
    const/4 v13, 0x0

    .line 47
    const/4 v14, 0x0

    .line 48
    const/4 v15, 0x0

    .line 49
    invoke-direct/range {v3 .. v17}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 50
    .line 51
    .line 52
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 53
    .line 54
    return-void
.end method

.method private static final FORMAT_ITEMS$lambda$0(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getBoldLabel()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private static final FORMAT_ITEMS$lambda$1(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getItalicLabel()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private static final FORMAT_ITEMS$lambda$2(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getUnderlineLabel()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private static final FORMAT_ITEMS$lambda$3(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getStrikethroughLabel()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private static final FORMAT_ITEMS$lambda$4(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getSpoilerLabel()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private static final FORMAT_ITEMS$lambda$5(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getLinkLabel()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->FORMAT_ITEMS$lambda$0(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$applyFormat(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;Lcom/swmansion/enriched/markdown/input/model/StyleType;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->applyFormat(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getCustomItemTexts$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->customItemTexts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getFORMAT_ITEMS$cp()Ljava/util/List;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->FORMAT_ITEMS:Ljava/util/List;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getView$p(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$isFormatItemVisible(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->isFormatItemVisible(Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final applyFormat(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    sget-object v2, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 14
    .line 15
    if-ne p1, v2, :cond_0

    .line 16
    .line 17
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->showLinkDialog(II)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 22
    .line 23
    if-ge v0, v1, :cond_1

    .line 24
    .line 25
    invoke-virtual {p0, p1, v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyStyleToRange(Lcom/swmansion/enriched/markdown/input/model/StyleType;II)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_1
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleInlineStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->FORMAT_ITEMS$lambda$2(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->FORMAT_ITEMS$lambda$4(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->FORMAT_ITEMS$lambda$3(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->FORMAT_ITEMS$lambda$1(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->FORMAT_ITEMS$lambda$5(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic g(Landroid/widget/EditText;Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;IILandroid/content/DialogInterface;I)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->showLinkDialog$lambda$1(Landroid/widget/EditText;Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;IILandroid/content/DialogInterface;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final isFormatItemVisible(Lcom/swmansion/enriched/markdown/input/model/StyleType;)Z
    .locals 2

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    aget v0, v0, v1

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    throw p0

    .line 17
    :pswitch_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 18
    .line 19
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getLink()Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    return p0

    .line 24
    :pswitch_1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 25
    .line 26
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getSpoiler()Z

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    return p0

    .line 31
    :pswitch_2
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 32
    .line 33
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getStrikethrough()Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    return p0

    .line 38
    :pswitch_3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 39
    .line 40
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getUnderline()Z

    .line 41
    .line 42
    .line 43
    move-result p0

    .line 44
    return p0

    .line 45
    :pswitch_4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 46
    .line 47
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getItalic()Z

    .line 48
    .line 49
    .line 50
    move-result p0

    .line 51
    return p0

    .line 52
    :pswitch_5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 53
    .line 54
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->getBold()Z

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    return p0

    .line 59
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private final showLinkDialog(II)V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {v0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x1

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    move v2, v1

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/4 v2, 0x0

    .line 13
    :goto_0
    new-instance v3, Landroid/widget/EditText;

    .line 14
    .line 15
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 16
    .line 17
    invoke-virtual {v4}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    invoke-direct {v3, v4}, Landroid/widget/EditText;-><init>(Landroid/content/Context;)V

    .line 22
    .line 23
    .line 24
    const-string v4, "https://example.com"

    .line 25
    .line 26
    invoke-virtual {v3, v4}, Landroid/widget/TextView;->setHint(Ljava/lang/CharSequence;)V

    .line 27
    .line 28
    .line 29
    const/16 v4, 0x11

    .line 30
    .line 31
    invoke-virtual {v3, v4}, Landroid/widget/TextView;->setInputType(I)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v3, v1}, Landroid/widget/TextView;->setSingleLine(Z)V

    .line 35
    .line 36
    .line 37
    if-eqz v0, :cond_1

    .line 38
    .line 39
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    if-eqz v0, :cond_1

    .line 44
    .line 45
    invoke-virtual {v3, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 46
    .line 47
    .line 48
    :cond_1
    new-instance v0, Lk4;

    .line 49
    .line 50
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 51
    .line 52
    invoke-virtual {v1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    invoke-direct {v0, v1}, Lk4;-><init>(Landroid/content/Context;)V

    .line 57
    .line 58
    .line 59
    if-eqz v2, :cond_2

    .line 60
    .line 61
    const-string v1, "Edit Link"

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_2
    const-string v1, "Add Link"

    .line 65
    .line 66
    :goto_1
    iget-object v4, v0, Lk4;->X:Ljava/lang/Object;

    .line 67
    .line 68
    check-cast v4, Lg4;

    .line 69
    .line 70
    iput-object v1, v4, Lg4;->d:Ljava/lang/CharSequence;

    .line 71
    .line 72
    iput-object v3, v4, Lg4;->q:Landroid/view/View;

    .line 73
    .line 74
    if-eqz v2, :cond_3

    .line 75
    .line 76
    const-string v1, "Update"

    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_3
    const-string v1, "Add"

    .line 80
    .line 81
    :goto_2
    new-instance v2, Lbf1;

    .line 82
    .line 83
    invoke-direct {v2, v3, p0, p1, p2}, Lbf1;-><init>(Landroid/widget/EditText;Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;II)V

    .line 84
    .line 85
    .line 86
    iput-object v1, v4, Lg4;->g:Ljava/lang/String;

    .line 87
    .line 88
    iput-object v2, v4, Lg4;->h:Landroid/content/DialogInterface$OnClickListener;

    .line 89
    .line 90
    const-string p0, "Cancel"

    .line 91
    .line 92
    iput-object p0, v4, Lg4;->i:Ljava/lang/CharSequence;

    .line 93
    .line 94
    const/4 p0, 0x0

    .line 95
    iput-object p0, v4, Lg4;->j:Landroid/content/DialogInterface$OnClickListener;

    .line 96
    .line 97
    invoke-virtual {v0}, Lk4;->a()Ll4;

    .line 98
    .line 99
    .line 100
    move-result-object p0

    .line 101
    invoke-virtual {p0}, Landroid/app/Dialog;->show()V

    .line 102
    .line 103
    .line 104
    return-void
.end method

.method private static final showLinkDialog$lambda$1(Landroid/widget/EditText;Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;IILandroid/content/DialogInterface;I)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/widget/EditText;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-static {p0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 18
    .line 19
    .line 20
    move-result p4

    .line 21
    if-lez p4, :cond_0

    .line 22
    .line 23
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 24
    .line 25
    invoke-virtual {p1, p0, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setLinkForRange(Ljava/lang/String;II)V

    .line 26
    .line 27
    .line 28
    :cond_0
    return-void
.end method


# virtual methods
.method public final copyAsMarkdown()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->markdownForSelectedRange()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    const-string v1, "clipboard"

    .line 16
    .line 17
    invoke-virtual {p0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    instance-of v1, p0, Landroid/content/ClipboardManager;

    .line 22
    .line 23
    if-eqz v1, :cond_0

    .line 24
    .line 25
    check-cast p0, Landroid/content/ClipboardManager;

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    const/4 p0, 0x0

    .line 29
    :goto_0
    if-nez p0, :cond_2

    .line 30
    .line 31
    :cond_1
    return-void

    .line 32
    :cond_2
    sget-object v1, Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;->INSTANCE:Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;

    .line 33
    .line 34
    invoke-virtual {v1, v0, v0}, Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;->newMarkdownClip(Ljava/lang/String;Ljava/lang/String;)Landroid/content/ClipData;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {p0, v0}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public final getFormatMenuConfig()Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSelectionMenuConfig()Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final install()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->view:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    new-instance v1, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;

    .line 4
    .line 5
    invoke-direct {v1, p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu$install$1;-><init>(Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0, v1}, Lo8;->setCustomSelectionActionModeCallback(Landroid/view/ActionMode$Callback;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final setContextMenuItems(Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->customItemTexts:Ljava/util/List;

    .line 5
    .line 6
    return-void
.end method

.method public final setFormatMenuConfig(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->formatMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 5
    .line 6
    return-void
.end method

.method public final setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 5
    .line 6
    return-void
.end method
