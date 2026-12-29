.class public final Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->updateTaskListItemCheckedState(Landroid/widget/TextView;IZLcom/swmansion/enriched/markdown/styles/StyleConfig;)Z
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "ListSpanState"
.end annotation


# instance fields
.field private final end:I

.field private final flags:I

.field private final span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

.field private final start:I


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;III)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->start:I

    .line 10
    .line 11
    iput p3, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->end:I

    .line 12
    .line 13
    iput p4, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->flags:I

    .line 14
    .line 15
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;Lcom/swmansion/enriched/markdown/spans/BaseListSpan;IIIILjava/lang/Object;)Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->start:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->end:I

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->flags:I

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->copy(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;III)Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final component4()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->flags:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;III)Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;-><init>(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;III)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget v1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->start:I

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->start:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget v1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->end:I

    .line 32
    .line 33
    iget v3, p1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->end:I

    .line 34
    .line 35
    if-eq v1, v3, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->flags:I

    .line 39
    .line 40
    iget p1, p1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->flags:I

    .line 41
    .line 42
    if-eq p0, p1, :cond_5

    .line 43
    .line 44
    return v2

    .line 45
    :cond_5
    return v0
.end method

.method public final getEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final getFlags()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->flags:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSpan()Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget v2, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->start:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->end:I

    .line 17
    .line 18
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->flags:I

    .line 23
    .line 24
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    add-int/2addr p0, v0

    .line 29
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->span:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->start:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->end:I

    .line 6
    .line 7
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->flags:I

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "ListSpanState(span="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", start="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", end="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", flags="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
