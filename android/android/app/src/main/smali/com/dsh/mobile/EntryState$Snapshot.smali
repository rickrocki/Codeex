.class public final Lcom/dsh/mobile/EntryState$Snapshot;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/EntryState;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Snapshot"
.end annotation


# instance fields
.field private final recentDevice:Ljava/lang/String;

.field private final recentSession:Ljava/lang/String;

.field private final recentTitle:Ljava/lang/String;

.field private final shortcutInbox:Ljava/lang/String;

.field private final shortcutRecent:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentDevice:Ljava/lang/String;

    .line 20
    .line 21
    iput-object p2, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 22
    .line 23
    iput-object p3, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentTitle:Ljava/lang/String;

    .line 24
    .line 25
    iput-object p4, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutRecent:Ljava/lang/String;

    .line 26
    .line 27
    iput-object p5, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutInbox:Ljava/lang/String;

    .line 28
    .line 29
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/EntryState$Snapshot;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/dsh/mobile/EntryState$Snapshot;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentDevice:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentTitle:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutRecent:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutInbox:Ljava/lang/String;

    .line 30
    .line 31
    :cond_4
    move-object p6, p4

    .line 32
    move-object p7, p5

    .line 33
    move-object p4, p2

    .line 34
    move-object p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move-object p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/dsh/mobile/EntryState$Snapshot;->copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/EntryState$Snapshot;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentDevice:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentTitle:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutRecent:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutInbox:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/EntryState$Snapshot;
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    new-instance p0, Lcom/dsh/mobile/EntryState$Snapshot;

    .line 17
    .line 18
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/EntryState$Snapshot;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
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
    instance-of v1, p1, Lcom/dsh/mobile/EntryState$Snapshot;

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
    check-cast p1, Lcom/dsh/mobile/EntryState$Snapshot;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentDevice:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/dsh/mobile/EntryState$Snapshot;->recentDevice:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentTitle:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/dsh/mobile/EntryState$Snapshot;->recentTitle:Ljava/lang/String;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-object v1, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutRecent:Ljava/lang/String;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutRecent:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutInbox:Ljava/lang/String;

    .line 58
    .line 59
    iget-object p1, p1, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutInbox:Ljava/lang/String;

    .line 60
    .line 61
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    if-nez p0, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    return v0
.end method

.method public final getHasRecent()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-lez p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method public final getRecentDevice()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentDevice:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRecentSession()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRecentTitle()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentTitle:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getShortcutInbox()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutInbox:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getShortcutRecent()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutRecent:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentDevice:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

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
    iget-object v2, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentTitle:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutRecent:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutInbox:Ljava/lang/String;

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentDevice:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentSession:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/dsh/mobile/EntryState$Snapshot;->recentTitle:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutRecent:Ljava/lang/String;

    .line 8
    .line 9
    iget-object p0, p0, Lcom/dsh/mobile/EntryState$Snapshot;->shortcutInbox:Ljava/lang/String;

    .line 10
    .line 11
    const-string v4, ", recentSession="

    .line 12
    .line 13
    const-string v5, ", recentTitle="

    .line 14
    .line 15
    const-string v6, "Snapshot(recentDevice="

    .line 16
    .line 17
    invoke-static {v6, v0, v4, v1, v5}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    const-string v1, ", shortcutRecent="

    .line 22
    .line 23
    const-string v4, ", shortcutInbox="

    .line 24
    .line 25
    invoke-static {v0, v2, v1, v3, v4}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    const-string v1, ")"

    .line 29
    .line 30
    invoke-static {v0, p0, v1}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method
