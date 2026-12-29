.class public final Lcom/facebook/react/views/text/PreparedLayout;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final baseTextAttributes:Lcom/facebook/react/views/text/TextAttributeProps;

.field private final justificationMode:I

.field private final layout:Landroid/text/Layout;

.field private final maximumNumberOfLines:I

.field private final reactTags:[I

.field private final sourceText:Ljava/lang/CharSequence;

.field private final textBreakStrategy:I

.field private final verticalOffset:F


# direct methods
.method public constructor <init>(Landroid/text/Layout;IF[IIILcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/CharSequence;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/facebook/react/views/text/PreparedLayout;->layout:Landroid/text/Layout;

    .line 17
    .line 18
    iput p2, p0, Lcom/facebook/react/views/text/PreparedLayout;->maximumNumberOfLines:I

    .line 19
    .line 20
    iput p3, p0, Lcom/facebook/react/views/text/PreparedLayout;->verticalOffset:F

    .line 21
    .line 22
    iput-object p4, p0, Lcom/facebook/react/views/text/PreparedLayout;->reactTags:[I

    .line 23
    .line 24
    iput p5, p0, Lcom/facebook/react/views/text/PreparedLayout;->textBreakStrategy:I

    .line 25
    .line 26
    iput p6, p0, Lcom/facebook/react/views/text/PreparedLayout;->justificationMode:I

    .line 27
    .line 28
    iput-object p7, p0, Lcom/facebook/react/views/text/PreparedLayout;->baseTextAttributes:Lcom/facebook/react/views/text/TextAttributeProps;

    .line 29
    .line 30
    iput-object p8, p0, Lcom/facebook/react/views/text/PreparedLayout;->sourceText:Ljava/lang/CharSequence;

    .line 31
    .line 32
    return-void
.end method


# virtual methods
.method public final getBaseTextAttributes()Lcom/facebook/react/views/text/TextAttributeProps;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayout;->baseTextAttributes:Lcom/facebook/react/views/text/TextAttributeProps;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getJustificationMode()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/PreparedLayout;->justificationMode:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLayout()Landroid/text/Layout;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayout;->layout:Landroid/text/Layout;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMaximumNumberOfLines()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/PreparedLayout;->maximumNumberOfLines:I

    .line 2
    .line 3
    return p0
.end method

.method public final getReactTags()[I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayout;->reactTags:[I

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSourceText()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayout;->sourceText:Ljava/lang/CharSequence;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextBreakStrategy()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/PreparedLayout;->textBreakStrategy:I

    .line 2
    .line 3
    return p0
.end method

.method public final getVerticalOffset()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/PreparedLayout;->verticalOffset:F

    .line 2
    .line 3
    return p0
.end method
