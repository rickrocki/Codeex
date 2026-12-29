.class public final synthetic Lcn0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:I

.field public final synthetic X:I

.field public final synthetic Y:I

.field public final synthetic Z:Ljava/lang/String;

.field public final synthetic a0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public synthetic constructor <init>(IIILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcn0;->W:I

    .line 5
    .line 6
    iput p2, p0, Lcn0;->X:I

    .line 7
    .line 8
    iput p3, p0, Lcn0;->Y:I

    .line 9
    .line 10
    iput-object p4, p0, Lcn0;->Z:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p5, p0, Lcn0;->a0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 4

    .line 1
    iget-object v0, p0, Lcn0;->Z:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcn0;->a0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 4
    .line 5
    iget v2, p0, Lcn0;->W:I

    .line 6
    .line 7
    iget v3, p0, Lcn0;->X:I

    .line 8
    .line 9
    iget p0, p0, Lcn0;->Y:I

    .line 10
    .line 11
    invoke-static {v2, v3, p0, v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->d(IIILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Ln13;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
