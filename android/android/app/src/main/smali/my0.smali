.class public final Lmy0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lur2;


# instance fields
.field public final W:Landroid/content/Context;

.field public final X:Ljava/lang/String;

.field public final Y:Lk4;

.field public final Z:Lxt2;

.field public a0:Z


# direct methods
.method public constructor <init>(Landroid/content/Context;Ljava/lang/String;Lk4;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lmy0;->W:Landroid/content/Context;

    .line 11
    .line 12
    iput-object p2, p0, Lmy0;->X:Ljava/lang/String;

    .line 13
    .line 14
    iput-object p3, p0, Lmy0;->Y:Lk4;

    .line 15
    .line 16
    new-instance p1, Lia;

    .line 17
    .line 18
    const/16 p2, 0x10

    .line 19
    .line 20
    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 21
    .line 22
    .line 23
    new-instance p2, Lxt2;

    .line 24
    .line 25
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 26
    .line 27
    .line 28
    iput-object p2, p0, Lmy0;->Z:Lxt2;

    .line 29
    .line 30
    return-void
.end method


# virtual methods
.method public final H()Lhy0;
    .locals 1

    .line 1
    iget-object p0, p0, Lmy0;->Z:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lly0;

    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    invoke-virtual {p0, v0}, Lly0;->d(Z)Lhy0;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final close()V
    .locals 1

    .line 1
    iget-object p0, p0, Lmy0;->Z:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Lly0;

    .line 14
    .line 15
    invoke-virtual {p0}, Lly0;->close()V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method public final getDatabaseName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lmy0;->X:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setWriteAheadLoggingEnabled(Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Lmy0;->Z:Lxt2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lxt2;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    check-cast v0, Lly0;

    .line 14
    .line 15
    invoke-virtual {v0, p1}, Landroid/database/sqlite/SQLiteOpenHelper;->setWriteAheadLoggingEnabled(Z)V

    .line 16
    .line 17
    .line 18
    :cond_0
    iput-boolean p1, p0, Lmy0;->a0:Z

    .line 19
    .line 20
    return-void
.end method
