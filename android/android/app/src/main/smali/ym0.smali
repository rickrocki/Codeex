.class public final synthetic Lym0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhz0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lym0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lym0;->X:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Lym0;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lym0;->X:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 4
    .line 5
    check-cast p1, Ljava/lang/String;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p2, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;

    .line 11
    .line 12
    check-cast p3, Ljava/lang/Integer;

    .line 13
    .line 14
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 15
    .line 16
    .line 17
    move-result p3

    .line 18
    check-cast p4, Ljava/lang/Integer;

    .line 19
    .line 20
    invoke-virtual {p4}, Ljava/lang/Integer;->intValue()I

    .line 21
    .line 22
    .line 23
    move-result p4

    .line 24
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->d(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :pswitch_0
    check-cast p2, Ljava/lang/String;

    .line 30
    .line 31
    check-cast p3, Ljava/lang/Integer;

    .line 32
    .line 33
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 34
    .line 35
    .line 36
    move-result p3

    .line 37
    check-cast p4, Ljava/lang/Integer;

    .line 38
    .line 39
    invoke-virtual {p4}, Ljava/lang/Integer;->intValue()I

    .line 40
    .line 41
    .line 42
    move-result p4

    .line 43
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->e(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0

    .line 48
    :pswitch_1
    check-cast p2, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;

    .line 49
    .line 50
    check-cast p3, Ljava/lang/Integer;

    .line 51
    .line 52
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 53
    .line 54
    .line 55
    move-result p3

    .line 56
    check-cast p4, Ljava/lang/Integer;

    .line 57
    .line 58
    invoke-virtual {p4}, Ljava/lang/Integer;->intValue()I

    .line 59
    .line 60
    .line 61
    move-result p4

    .line 62
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->f(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    return-object p0

    .line 67
    :pswitch_2
    check-cast p2, Ljava/lang/String;

    .line 68
    .line 69
    check-cast p3, Ljava/lang/Integer;

    .line 70
    .line 71
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 72
    .line 73
    .line 74
    move-result p3

    .line 75
    check-cast p4, Ljava/lang/Integer;

    .line 76
    .line 77
    invoke-virtual {p4}, Ljava/lang/Integer;->intValue()I

    .line 78
    .line 79
    .line 80
    move-result p4

    .line 81
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->k(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    return-object p0

    .line 86
    nop

    .line 87
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
