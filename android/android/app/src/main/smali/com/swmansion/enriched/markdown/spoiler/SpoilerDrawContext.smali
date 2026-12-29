.class public final Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext$Companion;


# instance fields
.field private final backgroundColor:I

.field private final fontMetrics:Landroid/graphics/Paint$FontMetrics;

.field private final layout:Landroid/text/Layout;

.field private final paddingLeft:F

.field private final paddingTop:F

.field private final spans:[Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

.field private final text:Landroid/text/Spanned;

.field private final textView:Landroid/widget/TextView;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/widget/TextView;Landroid/text/Layout;Landroid/text/Spanned;[Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;FFLandroid/graphics/Paint$FontMetrics;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->textView:Landroid/widget/TextView;

    .line 20
    .line 21
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->layout:Landroid/text/Layout;

    .line 22
    .line 23
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->text:Landroid/text/Spanned;

    .line 24
    .line 25
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->spans:[Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 26
    .line 27
    iput p5, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->paddingLeft:F

    .line 28
    .line 29
    iput p6, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->paddingTop:F

    .line 30
    .line 31
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->fontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 32
    .line 33
    iput p8, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->backgroundColor:I

    .line 34
    .line 35
    return-void
.end method


# virtual methods
.method public final getBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getFontMetrics()Landroid/graphics/Paint$FontMetrics;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->fontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLayout()Landroid/text/Layout;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->layout:Landroid/text/Layout;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPaddingLeft()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->paddingLeft:F

    .line 2
    .line 3
    return p0
.end method

.method public final getPaddingTop()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->paddingTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final getSpans()[Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->spans:[Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getText()Landroid/text/Spanned;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->text:Landroid/text/Spanned;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextView()Landroid/widget/TextView;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    return-object p0
.end method
