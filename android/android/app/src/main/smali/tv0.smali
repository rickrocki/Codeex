.class public abstract Ltv0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcn2;


# instance fields
.field private final delegate:Lcn2;


# direct methods
.method public constructor <init>(Lcn2;)V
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
    iput-object p1, p0, Ltv0;->delegate:Lcn2;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final -deprecated_delegate()Lcn2;
    .locals 0

    .line 1
    iget-object p0, p0, Ltv0;->delegate:Lcn2;

    .line 2
    .line 3
    return-object p0
.end method

.method public close()V
    .locals 0

    .line 1
    iget-object p0, p0, Ltv0;->delegate:Lcn2;

    .line 2
    .line 3
    invoke-interface {p0}, Lcn2;->close()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final delegate()Lcn2;
    .locals 0

    .line 1
    iget-object p0, p0, Ltv0;->delegate:Lcn2;

    .line 2
    .line 3
    return-object p0
.end method

.method public flush()V
    .locals 0

    .line 1
    iget-object p0, p0, Ltv0;->delegate:Lcn2;

    .line 2
    .line 3
    invoke-interface {p0}, Lcn2;->flush()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public timeout()Llx2;
    .locals 0

    .line 1
    iget-object p0, p0, Ltv0;->delegate:Lcn2;

    .line 2
    .line 3
    invoke-interface {p0}, Lcn2;->timeout()Llx2;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const/16 v1, 0x28

    .line 15
    .line 16
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    iget-object p0, p0, Ltv0;->delegate:Lcn2;

    .line 20
    .line 21
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const/16 p0, 0x29

    .line 25
    .line 26
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0
.end method

.method public write(Luk;J)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Ltv0;->delegate:Lcn2;

    .line 5
    .line 6
    invoke-interface {p0, p1, p2, p3}, Lcn2;->write(Luk;J)V

    .line 7
    .line 8
    .line 9
    return-void
.end method
