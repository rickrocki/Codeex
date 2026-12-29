.class final Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/PreparedLayoutTextView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "TextSelection"
.end annotation


# instance fields
.field private end:I

.field private path:Landroid/graphics/Path;

.field private start:I


# direct methods
.method public constructor <init>(IILandroid/graphics/Path;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->start:I

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->end:I

    .line 10
    .line 11
    iput-object p3, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->path:Landroid/graphics/Path;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final getEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPath()Landroid/graphics/Path;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->path:Landroid/graphics/Path;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final setEnd(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->end:I

    .line 2
    .line 3
    return-void
.end method

.method public final setPath(Landroid/graphics/Path;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->path:Landroid/graphics/Path;

    .line 5
    .line 6
    return-void
.end method

.method public final setStart(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->start:I

    .line 2
    .line 3
    return-void
.end method
