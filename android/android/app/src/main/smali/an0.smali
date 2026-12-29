.class public final synthetic Lan0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:J

.field public final synthetic Y:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;


# direct methods
.method public synthetic constructor <init>(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lan0;->W:B

    .line 2
    .line 3
    iput-wide p1, p0, Lan0;->X:J

    .line 4
    .line 5
    iput-object p3, p0, Lan0;->Y:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lan0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lan0;->Y:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 4
    .line 5
    iget-wide v2, p0, Lan0;->X:J

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {v2, v3, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->e(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {v2, v3, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->j(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    nop

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
