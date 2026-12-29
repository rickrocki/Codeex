.class public final Lcom/facebook/react/views/text/ReactTextUpdate;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/ReactTextUpdate$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/views/text/ReactTextUpdate$Companion;


# instance fields
.field private final baseTextAttributes:Lcom/facebook/react/views/text/TextAttributeProps;

.field private final jsEventCounter:I

.field private final justificationMode:I

.field private final text:Landroid/text/Spanned;

.field private final textAlign:I

.field private final textBreakStrategy:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/ReactTextUpdate$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/ReactTextUpdate$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/text/ReactTextUpdate;->Companion:Lcom/facebook/react/views/text/ReactTextUpdate$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/text/Spanned;IIIILcom/facebook/react/views/text/TextAttributeProps;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->text:Landroid/text/Spanned;

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->jsEventCounter:I

    .line 10
    .line 11
    iput p3, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->textAlign:I

    .line 12
    .line 13
    iput p4, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->textBreakStrategy:I

    .line 14
    .line 15
    iput p5, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->justificationMode:I

    .line 16
    .line 17
    iput-object p6, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->baseTextAttributes:Lcom/facebook/react/views/text/TextAttributeProps;

    .line 18
    .line 19
    return-void
.end method

.method public synthetic constructor <init>(Landroid/text/Spanned;IIIILcom/facebook/react/views/text/TextAttributeProps;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 7

    and-int/lit8 p7, p7, 0x20

    if-eqz p7, :cond_0

    const/4 p6, 0x0

    :cond_0
    move-object v0, p0

    move-object v1, p1

    move v2, p2

    move v3, p3

    move v4, p4

    move v5, p5

    move-object v6, p6

    .line 20
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/views/text/ReactTextUpdate;-><init>(Landroid/text/Spanned;IIIILcom/facebook/react/views/text/TextAttributeProps;)V

    return-void
.end method

.method public static final buildReactTextUpdateFromState(Landroid/text/Spanned;IIII)Lcom/facebook/react/views/text/ReactTextUpdate;
    .locals 6

    .line 1
    sget-object v0, Lcom/facebook/react/views/text/ReactTextUpdate;->Companion:Lcom/facebook/react/views/text/ReactTextUpdate$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move v2, p1

    .line 5
    move v3, p2

    .line 6
    move v4, p3

    .line 7
    move v5, p4

    .line 8
    invoke-virtual/range {v0 .. v5}, Lcom/facebook/react/views/text/ReactTextUpdate$Companion;->buildReactTextUpdateFromState(Landroid/text/Spanned;IIII)Lcom/facebook/react/views/text/ReactTextUpdate;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method


# virtual methods
.method public final getBaseTextAttributes()Lcom/facebook/react/views/text/TextAttributeProps;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->baseTextAttributes:Lcom/facebook/react/views/text/TextAttributeProps;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getJsEventCounter()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->jsEventCounter:I

    .line 2
    .line 3
    return p0
.end method

.method public final getJustificationMode()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->justificationMode:I

    .line 2
    .line 3
    return p0
.end method

.method public final getText()Landroid/text/Spanned;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->text:Landroid/text/Spanned;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextAlign()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->textAlign:I

    .line 2
    .line 3
    return p0
.end method

.method public final getTextBreakStrategy()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/ReactTextUpdate;->textBreakStrategy:I

    .line 2
    .line 3
    return p0
.end method
