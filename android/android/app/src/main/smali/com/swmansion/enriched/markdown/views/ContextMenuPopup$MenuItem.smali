.class public final Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "MenuItem"
.end annotation


# instance fields
.field private final icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

.field private final label:Ljava/lang/String;

.field private final onClick:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;",
            "Ljava/lang/String;",
            "Lsy0;",
            ")V"
        }
    .end annotation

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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->label:Ljava/lang/String;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->onClick:Lsy0;

    .line 18
    .line 19
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->label:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->onClick:Lsy0;

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->copy(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->label:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lsy0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lsy0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->onClick:Lsy0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;",
            "Ljava/lang/String;",
            "Lsy0;",
            ")",
            "Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;"
        }
    .end annotation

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
    new-instance p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;

    .line 11
    .line 12
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;-><init>(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V

    .line 13
    .line 14
    .line 15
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->label:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->label:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-nez v1, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->onClick:Lsy0;

    .line 32
    .line 33
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->onClick:Lsy0;

    .line 34
    .line 35
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-nez p0, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    return v0
.end method

.method public final getIcon()Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->label:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnClick()Lsy0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lsy0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->onClick:Lsy0;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->label:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->onClick:Lsy0;

    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    add-int/2addr p0, v0

    .line 23
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->label:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->onClick:Lsy0;

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "MenuItem(icon="

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", label="

    .line 18
    .line 19
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", onClick="

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string p0, ")"

    .line 34
    .line 35
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
