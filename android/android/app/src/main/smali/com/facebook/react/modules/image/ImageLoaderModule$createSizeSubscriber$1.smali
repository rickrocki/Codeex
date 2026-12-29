.class public final Lcom/facebook/react/modules/image/ImageLoaderModule$createSizeSubscriber$1;
.super Lgh;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/modules/image/ImageLoaderModule;->createSizeSubscriber(Lcom/facebook/react/bridge/Promise;)Loa0;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lgh;"
    }
.end annotation


# instance fields
.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onFailureImpl(Lp90;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp90;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 5
    .line 6
    check-cast p1, Lo;

    .line 7
    .line 8
    invoke-virtual {p1}, Lo;->c()Ljava/lang/Throwable;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    const-string v0, "E_GET_SIZE_FAILURE"

    .line 13
    .line 14
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public onNewResultImpl(Lp90;)V
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp90;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-object v0, p1

    .line 5
    check-cast v0, Lo;

    .line 6
    .line 7
    invoke-virtual {v0}, Lo;->f()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-interface {p1}, Lp90;->getResult()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    check-cast p1, Lx10;

    .line 19
    .line 20
    const-string v0, "Failed to get the size of the image"

    .line 21
    .line 22
    const-string v1, "E_GET_SIZE_FAILURE"

    .line 23
    .line 24
    if-eqz p1, :cond_7

    .line 25
    .line 26
    const/4 v2, 0x0

    .line 27
    :try_start_0
    new-instance v3, Ldl0;

    .line 28
    .line 29
    invoke-direct {v3, p1}, Ldl0;-><init>(Lx10;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 30
    .line 31
    .line 32
    :try_start_1
    invoke-virtual {v3}, Ldl0;->z()V

    .line 33
    .line 34
    .line 35
    iget v2, v3, Ldl0;->Y:I

    .line 36
    .line 37
    const/16 v4, 0x5a

    .line 38
    .line 39
    if-eq v2, v4, :cond_1

    .line 40
    .line 41
    invoke-virtual {v3}, Ldl0;->z()V

    .line 42
    .line 43
    .line 44
    iget v2, v3, Ldl0;->Y:I

    .line 45
    .line 46
    const/16 v4, 0x10e

    .line 47
    .line 48
    if-eq v2, v4, :cond_1

    .line 49
    .line 50
    invoke-virtual {v3}, Ldl0;->z()V

    .line 51
    .line 52
    .line 53
    iget v2, v3, Ldl0;->Z:I

    .line 54
    .line 55
    const/4 v4, 0x5

    .line 56
    if-eq v2, v4, :cond_1

    .line 57
    .line 58
    invoke-virtual {v3}, Ldl0;->z()V

    .line 59
    .line 60
    .line 61
    iget v2, v3, Ldl0;->Z:I

    .line 62
    .line 63
    const/4 v4, 0x7

    .line 64
    if-eq v2, v4, :cond_1

    .line 65
    .line 66
    const/4 v2, 0x0

    .line 67
    goto :goto_0

    .line 68
    :cond_1
    const/4 v2, 0x1

    .line 69
    :goto_0
    if-eqz v2, :cond_2

    .line 70
    .line 71
    invoke-virtual {v3}, Ldl0;->z()V

    .line 72
    .line 73
    .line 74
    iget v4, v3, Ldl0;->b0:I

    .line 75
    .line 76
    goto :goto_1

    .line 77
    :cond_2
    invoke-virtual {v3}, Ldl0;->z()V

    .line 78
    .line 79
    .line 80
    iget v4, v3, Ldl0;->a0:I

    .line 81
    .line 82
    :goto_1
    if-eqz v2, :cond_3

    .line 83
    .line 84
    invoke-virtual {v3}, Ldl0;->z()V

    .line 85
    .line 86
    .line 87
    iget v2, v3, Ldl0;->a0:I

    .line 88
    .line 89
    goto :goto_2

    .line 90
    :cond_3
    invoke-virtual {v3}, Ldl0;->z()V

    .line 91
    .line 92
    .line 93
    iget v2, v3, Ldl0;->b0:I

    .line 94
    .line 95
    :goto_2
    if-ltz v4, :cond_4

    .line 96
    .line 97
    if-ltz v2, :cond_4

    .line 98
    .line 99
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    new-instance v5, Lcom/facebook/react/bridge/ReadableMapBuilder;

    .line 104
    .line 105
    invoke-direct {v5, v0}, Lcom/facebook/react/bridge/ReadableMapBuilder;-><init>(Lcom/facebook/react/bridge/WritableMap;)V

    .line 106
    .line 107
    .line 108
    const-string v6, "width"

    .line 109
    .line 110
    invoke-virtual {v5, v6, v4}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;I)V

    .line 111
    .line 112
    .line 113
    const-string v4, "height"

    .line 114
    .line 115
    invoke-virtual {v5, v4, v2}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;I)V

    .line 116
    .line 117
    .line 118
    iget-object v2, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 119
    .line 120
    invoke-interface {v2, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    goto :goto_3

    .line 124
    :cond_4
    iget-object v2, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 125
    .line 126
    invoke-interface {v2, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 127
    .line 128
    .line 129
    :goto_3
    invoke-virtual {v3}, Ldl0;->close()V

    .line 130
    .line 131
    .line 132
    invoke-virtual {p1}, Lx10;->close()V

    .line 133
    .line 134
    .line 135
    return-void

    .line 136
    :catchall_0
    move-exception p0

    .line 137
    move-object v2, v3

    .line 138
    goto :goto_5

    .line 139
    :catch_0
    move-exception v0

    .line 140
    move-object v2, v3

    .line 141
    goto :goto_4

    .line 142
    :catch_1
    move-exception v0

    .line 143
    :goto_4
    :try_start_2
    iget-object p0, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 144
    .line 145
    invoke-interface {p0, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 146
    .line 147
    .line 148
    if-eqz v2, :cond_5

    .line 149
    .line 150
    invoke-virtual {v2}, Ldl0;->close()V

    .line 151
    .line 152
    .line 153
    :cond_5
    invoke-virtual {p1}, Lx10;->close()V

    .line 154
    .line 155
    .line 156
    return-void

    .line 157
    :catchall_1
    move-exception p0

    .line 158
    :goto_5
    if-eqz v2, :cond_6

    .line 159
    .line 160
    invoke-virtual {v2}, Ldl0;->close()V

    .line 161
    .line 162
    .line 163
    :cond_6
    invoke-virtual {p1}, Lx10;->close()V

    .line 164
    .line 165
    .line 166
    throw p0

    .line 167
    :cond_7
    iget-object p0, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 168
    .line 169
    invoke-interface {p0, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    return-void
.end method
