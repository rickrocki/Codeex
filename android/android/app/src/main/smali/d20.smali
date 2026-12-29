.class public final synthetic Ld20;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Ld20;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ld20;->X:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Ld20;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Ld20;->X:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->c(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Ln13;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->f(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Ln13;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    nop

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
