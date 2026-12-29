.class public final Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$expandContiguousSpoilers$$inlined$sortedBy$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Comparator;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->expandContiguousSpoilers(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;)Ljava/util/List;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Ljava/lang/Object;",
        ">",
        "Ljava/lang/Object;",
        "Ljava/util/Comparator;"
    }
.end annotation


# instance fields
.field final synthetic $buffer$inlined:Landroid/text/Spannable;


# direct methods
.method public constructor <init>(Landroid/text/Spannable;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$expandContiguousSpoilers$$inlined$sortedBy$1;->$buffer$inlined:Landroid/text/Spannable;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final compare(Ljava/lang/Object;Ljava/lang/Object;)I
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;TT;)I"
        }
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 2
    .line 3
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$expandContiguousSpoilers$$inlined$sortedBy$1;->$buffer$inlined:Landroid/text/Spannable;

    .line 4
    .line 5
    invoke-interface {v0, p1}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    check-cast p2, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 14
    .line 15
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$expandContiguousSpoilers$$inlined$sortedBy$1;->$buffer$inlined:Landroid/text/Spannable;

    .line 16
    .line 17
    invoke-interface {p0, p2}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-interface {p1, p0}, Ljava/lang/Comparable;->compareTo(Ljava/lang/Object;)I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    return p0
.end method
