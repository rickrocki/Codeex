.class public final Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

.field private final formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final addLink(Ljava/lang/String;IILandroid/text/Spannable;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-lt p2, p3, :cond_0

    .line 5
    .line 6
    return-void

    .line 7
    :cond_0
    if-eqz p4, :cond_1

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 10
    .line 11
    invoke-virtual {v0, p4, p2, p3}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->clearAutoLinkInRange(Landroid/text/Spannable;II)V

    .line 12
    .line 13
    .line 14
    :cond_1
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 15
    .line 16
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 17
    .line 18
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 19
    .line 20
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->sanitizeUrl(Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-direct {v0, v1, p2, p3, p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p4, v0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->addRange(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public final linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 4
    .line 5
    invoke-virtual {v0, v1, p1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    if-ne p1, p2, :cond_0

    .line 12
    .line 13
    if-lez p1, :cond_0

    .line 14
    .line 15
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 16
    .line 17
    add-int/lit8 p1, p1, -0x1

    .line 18
    .line 19
    invoke-virtual {p0, v1, p1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :cond_0
    const/4 p0, 0x0

    .line 25
    return-object p0

    .line 26
    :cond_1
    return-object v0
.end method

.method public final linkRangeForDeletion(I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;
    .locals 1

    .line 1
    if-gtz p1, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return-object p0

    .line 5
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 6
    .line 7
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 8
    .line 9
    add-int/lit8 p1, p1, -0x1

    .line 10
    .line 11
    invoke-virtual {p0, v0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final removeLink(II)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    if-nez p1, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->removeRange(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 12
    .line 13
    .line 14
    const/4 p0, 0x1

    .line 15
    return p0
.end method

.method public final sanitizeUrl(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, "("

    .line 5
    .line 6
    const-string v0, "%28"

    .line 7
    .line 8
    invoke-static {p1, p0, v0}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    const-string p1, ")"

    .line 13
    .line 14
    const-string v0, "%29"

    .line 15
    .line 16
    invoke-static {p0, p1, v0}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method

.method public final setLinkUrl(Ljava/lang/String;IILandroid/text/Spannable;)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p2, p3}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    const/4 v1, 0x1

    .line 9
    if-eqz v0, :cond_3

    .line 10
    .line 11
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    if-lt p2, v2, :cond_0

    .line 16
    .line 17
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-le p3, v2, :cond_1

    .line 22
    .line 23
    :cond_0
    const/4 v0, 0x0

    .line 24
    :cond_1
    if-eqz v0, :cond_3

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->setUrl(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    if-eqz p4, :cond_2

    .line 30
    .line 31
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 32
    .line 33
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 38
    .line 39
    .line 40
    move-result p2

    .line 41
    invoke-virtual {p0, p4, p1, p2}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->clearAutoLinkInRange(Landroid/text/Spannable;II)V

    .line 42
    .line 43
    .line 44
    :cond_2
    return v1

    .line 45
    :cond_3
    if-ne p2, p3, :cond_4

    .line 46
    .line 47
    const/4 p0, 0x0

    .line 48
    return p0

    .line 49
    :cond_4
    if-eqz p4, :cond_5

    .line 50
    .line 51
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 52
    .line 53
    invoke-virtual {v0, p4, p2, p3}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->clearAutoLinkInRange(Landroid/text/Spannable;II)V

    .line 54
    .line 55
    .line 56
    :cond_5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 57
    .line 58
    new-instance p4, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 59
    .line 60
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 61
    .line 62
    invoke-direct {p4, v0, p2, p3, p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {p0, p4}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->addRange(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 66
    .line 67
    .line 68
    return v1
.end method
