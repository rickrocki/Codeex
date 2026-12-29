.class public final synthetic Ln92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lz32;


# instance fields
.field public final synthetic a:I

.field public final synthetic b:Lcom/facebook/react/views/textinput/ReactEditText;

.field public final synthetic c:I


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/views/textinput/ReactEditText;II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p2, p0, Ln92;->a:I

    .line 5
    .line 6
    iput-object p1, p0, Ln92;->b:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 7
    .line 8
    iput p3, p0, Ln92;->c:I

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final test(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    iget v0, p0, Ln92;->c:I

    .line 2
    .line 3
    check-cast p1, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;

    .line 4
    .line 5
    iget v1, p0, Ln92;->a:I

    .line 6
    .line 7
    iget-object p0, p0, Ln92;->b:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 8
    .line 9
    invoke-static {v1, p0, v0, p1}, Lcom/facebook/react/views/textinput/ReactEditText;->b(ILcom/facebook/react/views/textinput/ReactEditText;ILcom/facebook/react/views/text/internal/span/CustomStyleSpan;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method
