.class final Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/TextLayoutManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "CreateLayoutResult"
.end annotation


# instance fields
.field private final justificationMode:I

.field private final layout:Landroid/text/Layout;

.field private final textBreakStrategy:I


# direct methods
.method public constructor <init>(Landroid/text/Layout;II)V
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
    iput-object p1, p0, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->layout:Landroid/text/Layout;

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->textBreakStrategy:I

    .line 10
    .line 11
    iput p3, p0, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->justificationMode:I

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final getJustificationMode()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->justificationMode:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLayout()Landroid/text/Layout;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->layout:Landroid/text/Layout;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextBreakStrategy()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->textBreakStrategy:I

    .line 2
    .line 3
    return p0
.end method
